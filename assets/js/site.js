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
