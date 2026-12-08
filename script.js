"use strict";
// desktop scale for non-hero sections
function setZ() { document.documentElement.style.setProperty("--z", Math.max(1, Math.min(1.8, innerWidth * 0.86 / 1100)).toFixed(3)) }
setZ(); addEventListener("resize", setZ);
// countdown
let t = 12 * 3600 + 39 * 60 + 11;
const pad = n => String(n).padStart(2, '0');
setInterval(() => {
    t = t > 0 ? t - 1 : 24 * 3600;
    const H = document.getElementById('h'), M = document.getElementById('m'), S = document.getElementById('s'); if (!H) return; H.textContent = pad(Math.floor(t / 3600)); M.textContent = pad(Math.floor(t % 3600 / 60)); S.textContent = pad(t % 60)
}, 1000);
// accordion
document.querySelectorAll('.acc>div').forEach(d => d.addEventListener('click', () => {
    const was = d.classList.contains('open');
    document.querySelectorAll('.acc>div').forEach(x => x.classList.remove('open'));
    if (!was) d.classList.add('open');
}));

// bestsellers carousel (mobile)
(function () {
    const r = document.getElementById('bsRow'); if (!r) return; const c = [...r.children];
    const cur = document.getElementById('bsCur'), fill = document.getElementById('bsFill'); document.getElementById('bsTot').textContent = String(c.length).padStart(2, '0');
    function idx() { const m = r.scrollLeft + r.clientWidth / 2; let b = 0, d = 1e9; c.forEach((e, i) => { const x = Math.abs(e.offsetLeft + e.offsetWidth / 2 - m); if (x < d) { d = x; b = i } }); return b }
    function upd() { const i = idx(); c.forEach((e, j) => e.classList.toggle('on', j === i)); cur.textContent = String(i + 1).padStart(2, '0'); fill.style.width = (100 / c.length) + '%'; fill.style.marginLeft = (i * 100 / c.length) + '%' }
    function go(i) { i = Math.max(0, Math.min(c.length - 1, i)); const e = c[i]; r.scrollTo({ left: e.offsetLeft + e.offsetWidth / 2 - r.clientWidth / 2, behavior: 'smooth' }) }
    r.addEventListener('scroll', () => requestAnimationFrame(upd));
    document.getElementById('bsPrev').onclick = () => go(idx() - 1); document.getElementById('bsNext').onclick = () => go(idx() + 1);
    addEventListener('resize', upd); upd();
})();

// reel modal
(function () {
    const m = document.getElementById('reel'), f = document.getElementById('reelFrame'), b = document.getElementById('filmBtn'); if (!m || !b) return;
    const open = () => { f.src = 'https://www.instagram.com/reel/DOfh_w2DcOf/embed/'; m.hidden = false; document.body.style.overflow = 'hidden' };
    const close = () => { m.hidden = true; f.src = 'about:blank'; document.body.style.overflow = '' };
    b.addEventListener('click', open); b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open() } });
    m.addEventListener('click', e => { if (e.target.hasAttribute('data-x')) close() }); addEventListener('keydown', e => { if (e.key === 'Escape' && !m.hidden) close() });
})();

// auto-scroll rows (reviews, dishes)
(function () {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    function auto(el, speed) {
        if (!el) return; const kids = [...el.children]; if (kids.length < 2) return;
        kids.forEach(k => { const c = k.cloneNode(true); c.setAttribute('aria-hidden', 'true'); el.appendChild(c) });
        let acc = el.scrollLeft, paused = false, t;
        const loop = () => {
            const w = el.children[kids.length].offsetLeft - el.children[0].offsetLeft;
            if (!paused && w > 0) { acc += speed; if (acc >= w + el.children[0].offsetLeft - el.children[0].offsetLeft) { acc -= w } el.scrollLeft = acc }
            else if (paused) { acc = el.scrollLeft }
            requestAnimationFrame(loop)
        };
        const hold = () => { paused = true; clearTimeout(t) }, go = () => { clearTimeout(t); t = setTimeout(() => { acc = el.scrollLeft; paused = false }, 1800) };
        el.addEventListener('mouseenter', hold); el.addEventListener('mouseleave', go);
        el.addEventListener('touchstart', hold, { passive: true }); el.addEventListener('touchend', go, { passive: true });
        el.addEventListener('wheel', () => { hold(); go() }, { passive: true });
        requestAnimationFrame(loop);
    }
    auto(document.querySelector('.rv'), 0.7); auto(document.querySelector('.dishes'), 0.7);
})();

// wire inquiry buttons on home page
document.querySelectorAll('[data-add-id],[data-enquire-id]').forEach(btn => {
    btn.addEventListener('click', e => {
        e.preventDefault();
        const id = btn.getAttribute('data-enquire-id') || btn.getAttribute('data-add-id');
        if (window.AmarlalStore) window.AmarlalStore.openInquiryModal(id, false);
    });
});
