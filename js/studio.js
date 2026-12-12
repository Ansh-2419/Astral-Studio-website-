'use strict';

/* ASTRAL's own addons: everything except Dorios' UtilityCraft and community packs */
function loadStudioStats() {
  const own = [
    ...ASTRAL_UC.extensions,
    ASTRAL_GC.root, ...ASTRAL_GC.extensions,
    ...ASTRAL_ST,
  ].filter((a) => !a.community);
  const total = own.reduce((sum, a) => sum + (a.downloads || 0), 0);
  const published = own.filter((a) => a.cfUrl || a.mcpdlUrl || (a.links || []).length).length;
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set('totalDlStat', formatDL(total));
  set('publishedStat', published);
}

function handleUpload() {
  if (!requireLogin('upload addons')) return;
  showToast('Upload coming soon!', '🚧');
}

function renderMyAddons() {
  const wrap = document.getElementById('myAddons');
  if (!wrap || !APP.user) return;
  wrap.style.display = 'block';
  document.getElementById('myAddonList').innerHTML = `
    <div class="studio-empty">
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
      <p>No addons published yet. Upload your first .mcaddon above.</p>
    </div>`;
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('uploadBox')?.addEventListener('click', handleUpload);
  loadStudioStats();
  renderMyAddons();
});
