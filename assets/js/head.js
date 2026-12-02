/* Runs in <head> before first paint: applies the saved theme and decides whether gentle motion is on,
   so the page never flashes the wrong colours or jumps. */
(function () {
  var r = document.documentElement, t = null, m = null;
  try { t = localStorage.getItem('theme'); m = localStorage.getItem('motion'); } catch (e) {}
  if (t) r.dataset.theme = t;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (m ? m === 'on' : !reduce) r.classList.add('motion');
})();
