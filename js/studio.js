'use strict';
/**
 * studio.js — Studio page: totals, plus one scrolling row each for Addons, Worlds and Resource Packs.
 * The cards themselves are drawn by js/cards.js.
 */
(function () {
  const ROWS = { addon: 'Addon', world: 'World', resource: 'Resource' };   // id suffixes in studio.html

  function renderStats(list) {
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('totalDlStat', formatDL(list.reduce((sum, a) => sum + (a.downloads || 0), 0)));
    set('publishedStat', list.filter((a) => a.cfUrl || a.mcpdlUrl || (a.links || []).length).length);
  }

  function renderRows(list) {
    Object.entries(ROWS).forEach(([type, name]) => {
      const row = document.getElementById('row' + name);
      if (!row) return;
      const items = list.filter((a) => typeOf(a) === type).sort(PROJECT_SORTS.downloads);
      row.innerHTML = items.map(addonCard).join('');
      document.getElementById('count' + name).textContent =
        items.length + (items.length === 1 ? ' project' : ' projects');
    });
  }

  /* Arrows scroll their row; they are removed from the layout when everything already fits */
  function wireScrollBtns() {
    document.querySelectorAll('.strip-wrap').forEach((wrap) => {
      const row = wrap.querySelector('.strip-row');
      const buttons = wrap.querySelectorAll('.scroll-btn');
      const update = () => buttons.forEach((b) => { b.hidden = row.scrollWidth <= row.clientWidth + 1; });
      wrap.querySelector('.scroll-btn.left')
        ?.addEventListener('click', () => row.scrollBy({ left: -310, behavior: 'smooth' }));
      wrap.querySelector('.scroll-btn.right')
        ?.addEventListener('click', () => row.scrollBy({ left: 310, behavior: 'smooth' }));
      window.addEventListener('resize', update);
      update();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const list = teamProjects();
    renderStats(list);
    renderRows(list);
    wireScrollBtns();
  });
})();
