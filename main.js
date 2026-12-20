// ON TOP OF THE WORLD - menu icon only
(() => {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  const toTop = () => window.scrollTo(0, 0);
  window.addEventListener('load', toTop);
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) toTop();
  });

  const button = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.nav-menu');
  if (!button || !menu) return;

  function close() {
    menu.classList.remove('open');
    button.classList.remove('active');
    button.setAttribute('aria-expanded', 'false');
  }

  button.addEventListener('click', () => {
    window.scrollTo(0, 0);
    const open = menu.classList.toggle('open');
    button.classList.toggle('active', open);
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  document.addEventListener('click', (event) => {
    if (!menu.classList.contains('open')) return;
    if (menu.contains(event.target) || button.contains(event.target)) return;
    close();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
  });
})();
