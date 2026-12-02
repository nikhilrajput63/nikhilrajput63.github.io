/* Proposal page: version switch, table of contents highlight, hero waveform, STNO demo, count-up numbers. */
(() => {
  const root = document.documentElement;
  const segs = { glance: document.getElementById('go-glance'), detailed: document.getElementById('go-detailed') };

  function setView(v) {
    root.dataset.view = v;
    for (const k in segs) k === v ? segs[k].setAttribute('aria-current', 'page') : segs[k].removeAttribute('aria-current');
    try { localStorage.setItem('proposal-view', v); } catch (e) {}
    // Newly shown sections should be visible straight away if they are already on screen.
    requestAnimationFrame(() => document.querySelectorAll('[data-reveal],[data-anim]').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) el.classList.add('in');
    }));
  }

  function route(first) {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h === 'glance' || h === 'detailed') { setView(h); if (!first) scrollTo({ top: 0 }); return; }
    const el = h && document.getElementById(h);
    if (el) {
      if (el.closest('.only-detailed') && root.dataset.view !== 'detailed') setView('detailed');
      else if (el.closest('.only-glance') && root.dataset.view !== 'glance') setView('glance');
      else setView(root.dataset.view);
      el.scrollIntoView();
      return;
    }
    setView(root.dataset.view === 'detailed' ? 'detailed' : 'glance');
  }
  addEventListener('hashchange', () => route(false));
  route(true);

  // Highlight the current section in the table of contents.
  const links = [...document.querySelectorAll('.toc a')];
  if ('IntersectionObserver' in window) {
    const byId = new Map();
    links.forEach(a => { const id = a.getAttribute('href').slice(1); (byId.get(id) || byId.set(id, []).get(id)).push(a); });
    const io = new IntersectionObserver(es => {
      for (const e of es) if (e.isIntersecting) {
        links.forEach(a => a.classList.remove('on'));
        (byId.get(e.target.id) || []).forEach(a => {
          a.classList.add('on');
          // Scroll only the table of contents sideways; never move the page itself.
          const toc = a.parentElement;
          if (toc.offsetParent) toc.scrollTo({ left: a.offsetLeft - toc.clientWidth / 2 + a.offsetWidth / 2, behavior: 'auto' });
        });
      }
    }, { rootMargin: '-35% 0px -60% 0px' });
    byId.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  // Hero: a mixed waveform, louder where voices overlap.
  const mix = document.getElementById('mix');
  if (mix) {
    const on = [[2, 30], [52, 80], [24, 56], [74, 94], [42, 60]];
    let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    let d = '';
    for (let i = 0; i <= 200; i++) {
      const x = i / 2; let n = 0;
      for (const [a, b] of on) if (x >= a && x <= b) n++;
      const amp = n === 0 ? 0.03 : Math.min(0.46, 0.14 + n * 0.11);
      const y = amp * (0.35 + 0.65 * rnd());
      d += `M${x.toFixed(2)} ${(50 - y * 100).toFixed(1)}V${(50 + y * 100).toFixed(1)}`;
    }
    mix.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" stroke="currentColor" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>`);
  }

  // STNO demo: silence / target / non-target / overlap for the chosen speaker.
  const maskEl = document.getElementById('stno-mask');
  if (maskEl) {
    const spk = [[[2, 30], [52, 80]], [[24, 56], [74, 94]], [[42, 60]]];
    const active = (s, x) => spk[s].some(([a, b]) => x >= a && x < b);
    const names = { S: 'silence', T: 'target alone', N: 'other speakers only', O: 'target overlapped' };
    function draw(t) {
      const runs = [];
      for (let x = 0; x < 100; x++) {
        const me = active(t, x), others = [0, 1, 2].some(s => s !== t && active(s, x));
        const c = me ? (others ? 'O' : 'T') : (others ? 'N' : 'S');
        if (runs.length && runs[runs.length - 1].c === c) runs[runs.length - 1].w++; else runs.push({ c, w: 1 });
      }
      maskEl.innerHTML = runs.map(r => `<span class="st-${r.c}" style="width:${r.w}%" title="${names[r.c]}"></span>`).join('');
      maskEl.setAttribute('aria-label', 'Mask for Speaker ' + (t + 1) + ': ' + runs.map(r => names[r.c]).join(', then '));
      document.getElementById('stno-who').textContent = 'for Speaker ' + (t + 1);
      document.querySelectorAll('.stno .pick button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.t === t)));
    }
    document.querySelectorAll('.stno .pick button').forEach(b => b.addEventListener('click', () => draw(+b.dataset.t)));
    draw(0);
  }

  // Count numbers up gently when they come into view (only if motion is on).
  const nums = document.querySelectorAll('[data-count]');
  if (nums.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return; io.unobserve(e.target);
      if (!root.classList.contains('motion')) return;
      const el = e.target, end = parseFloat(el.dataset.count), dec = +el.dataset.dec || 0, t0 = performance.now(), dur = 1400;
      const step = t => { const k = Math.min(1, (t - t0) / dur), v = end * (1 - Math.pow(1 - k, 3)); el.textContent = v.toFixed(dec); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), { threshold: 0.6 });
    nums.forEach(n => io.observe(n));
  }
})();

/* Signal pulses: small glowing dots travel along every data-flow arrow,
   and brighter pulses travel from the loss back towards the diariser along the gradient paths.
   They are hidden by CSS whenever motion is off. */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  document.querySelectorAll('.dia').forEach(svg => {
    svg.querySelectorAll('path.flow, path.grad-flow').forEach((p, k) => {
      const back = p.classList.contains('grad-flow');
      const len = p.getTotalLength();
      const n = back ? 3 : (len > 200 ? 2 : 1);
      const dur = Math.max(1.6, len / (back ? 170 : 110));
      const col = back ? (getComputedStyle(p).stroke || 'var(--c2)') : 'var(--accent)';
      for (let i = 0; i < n; i++) {
        const c = document.createElementNS(NS, 'g');
        c.setAttribute('class', 'pt');
        c.innerHTML = `<circle r="${back ? 8 : 6}" fill="${back ? col : '#9db8ff'}" opacity=".28"/><circle r="${back ? 3.6 : 2.6}" fill="${back ? col : '#ffffff'}"/>`;
        const m = document.createElementNS(NS, 'animateMotion');
        m.setAttribute('dur', dur.toFixed(2) + 's');
        m.setAttribute('repeatCount', 'indefinite');
        m.setAttribute('begin', (-(dur / n) * i - k * 0.37).toFixed(2) + 's');
        m.setAttribute('path', p.getAttribute('d'));
        c.appendChild(m);
        p.after(c);
      }
    });
    // Run the pulses only while the figure is on screen.
    if ('IntersectionObserver' in window && svg.pauseAnimations) {
      svg.pauseAnimations();
      const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? svg.unpauseAnimations() : svg.pauseAnimations()));
      io.observe(svg);
    }
  });
})();
