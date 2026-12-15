/**
 * global.ts — ASTRAL Studio shared runtime
 * Source TypeScript; compiled to js/global.js
 */
/* ── Path detection ── */
window.ROOT = location.pathname.includes('/pages/') ? '../' : '';
window.IMG = window.ROOT + 'images/';
/* ── Utils ── */
window.esc = (s) => String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
window.shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
};
/* ── Images: a file in /images/  OR a full https:// link ── */
window.imgUrl = (thumb) => /^(https?:)?\/\//i.test(String(thumb || '')) ? String(thumb) : window.IMG + String(thumb || '');
/* If a 256px CurseForge avatar is missing, fall back to the 64px one. */
window.IMG_FALLBACK = "onerror=\"this.onerror=null;this.src=this.src.replace('/256/256/','/64/64/')\"";
window.formatDL = (n) => {
    if (n == null)
        return null;
    if (n >= 1000000)
        return (n / 1000000).toFixed(1) + 'M';
    if (n >= 1000)
        return (n / 1000).toFixed(1) + 'K';
    return String(n);
};
