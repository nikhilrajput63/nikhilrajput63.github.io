/* Shared behaviour: theme toggle, motion toggle, reveal on scroll, reading progress. */
(() => {
  const root = document.documentElement;
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  // Theme: follows the system unless the visitor picks one.
  const theme = store.get('theme');
  if (theme) root.dataset.theme = theme;
  const themeBtn = document.getElementById('theme-btn');
  if (themeBtn) themeBtn.addEventListener('click', () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    store.set('theme', root.dataset.theme);
  });

  // Motion: on unless the system asks for reduced motion or the visitor turns it off.
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const motionBtn = document.getElementById('motion-btn');
  function applyMotion() {
    const pref = store.get('motion');
    const on = pref ? pref === 'on' : !reduce.matches;
    root.classList.toggle('motion', on);
    if (motionBtn) {
      motionBtn.setAttribute('aria-pressed', String(!on));
      motionBtn.querySelector('span').textContent = on ? 'Pause motion' : 'Play motion';
    }
    if (!on) document.querySelectorAll('[data-reveal],[data-anim]').forEach(el => el.classList.add('in'));
  }
  if (motionBtn) motionBtn.addEventListener('click', () => {
    store.set('motion', root.classList.contains('motion') ? 'off' : 'on');
    applyMotion();
  });
  reduce.addEventListener?.('change', applyMotion);
  applyMotion();

  // Reveal elements (and start figure animations) once they scroll into view.
  const targets = document.querySelectorAll('[data-reveal],[data-anim]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    targets.forEach(t => io.observe(t));
  } else targets.forEach(t => t.classList.add('in'));

  // Thin reading-progress line under the top bar.
  const prog = document.querySelector('.progress');
  if (prog) {
    let raf = 0;
    const upd = () => { raf = 0; const h = document.documentElement.scrollHeight - innerHeight; prog.style.setProperty('--p', h > 0 ? Math.min(1, scrollY / h) : 0); };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
    upd();
  }
})();

/* Email links copy the address instead of opening a mail app. */
(() => {
  let toast, timer;
  const show = (msg) => {
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'copy-toast'; toast.setAttribute('role', 'status'); toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = msg; toast.classList.add('on');
    clearTimeout(timer); timer = setTimeout(() => toast.classList.remove('on'), 2200);
  };
  const fallback = (text) => {
    const t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', '');
    t.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; document.body.appendChild(t); t.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
    t.remove(); return ok;
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href^="mailto:"]'); if (!a) return;
    e.preventDefault();
    const addr = decodeURIComponent(a.getAttribute('href').slice(7).split('?')[0]);
    const done = () => show('Email copied: ' + addr);
    const fail = () => show(fallback(addr) ? 'Email copied: ' + addr : addr);
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(addr).then(done, fail); else fail();
  });
  document.querySelectorAll('a[href^="mailto:"]').forEach(a => { if (!a.title) a.title = 'Click to copy the email address'; });
})();
