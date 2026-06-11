/* ═══════════════════════════════════════════════════════════
   ENTRY POINT
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  // Начальный маршрут из URL hash
  const hash = (location.hash || '#welcome').slice(1);
  route(ALL_SECTIONS.includes(hash) ? hash : 'welcome');
});

window.addEventListener('hashchange', () => {
  const hash = (location.hash || '#welcome').slice(1);
  if (ALL_SECTIONS.includes(hash) && hash !== currentSection) {
    route(hash);
  }
});
