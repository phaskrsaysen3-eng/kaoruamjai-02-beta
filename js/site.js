// ก้าวรวมใจ — ลูกเล่นของหน้าเว็บไซต์ (หน้าแรก · เครดิต)
// เน้นความนิ่ง สบายตา เหมาะสำหรับผู้สูงอายุ · ปิดการเคลื่อนไหวเองเมื่อเครื่องตั้งลดการเคลื่อนไหว
import { confetti, toast } from './ui.js';
import { initPwa } from './pwa.js';

const root = document.documentElement;
const moving = () => root.dataset.motion !== 'off';
const $ = (s) => document.querySelector(s);

/* ---------- เผยเนื้อหาอย่างนุ่มนวลเมื่อเลื่อนถึง ---------- */
const anims = document.querySelectorAll('[data-anim]');
if (!moving() || !('IntersectionObserver' in window)) anims.forEach((el) => el.classList.add('in'));
else {
  const io = new IntersectionObserver((list) => {
    for (const e of list) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('in');
      e.target.querySelectorAll('[data-count]').forEach(countUp);
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -2% 0px', threshold: 0.05 });
  anims.forEach((el) => io.observe(el));
}

/* ---------- ตัวเลขนับขึ้น ---------- */
function countUp(el) {
  if (el.dataset.done) return; el.dataset.done = '1';
  const to = Number(el.dataset.count), dec = Number(el.dataset.dec || 0), suf = el.dataset.suffix || '';
  const fmt = (v) => v.toLocaleString('th-TH', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf;
  if (!moving()) { el.textContent = fmt(to); return; }
  const t0 = performance.now(), dur = 900;
  const step = (t) => {
    const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
    el.textContent = fmt(to * e);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------- แตะตัวละครแล้วทักทาย ---------- */
const LINES = ['ไปเดินกันเถอะ!', 'วันนี้เดินครบยัง?', 'เขย่ามือไม่นับนะ', 'ชวนเพื่อนมาด้วยสิ', '+40 แต้ม!'];
const POSES = ['happy', 'cute', 'main', 'greet'];
const buddy = $('#buddy'), say = $('#say');
let n = 0, sayTimer;
if (buddy) {
  buddy.addEventListener('click', () => {
    n += 1;
    const img = buddy.querySelector('img');
    img.src = `assets/character/${POSES[n % POSES.length]}.png`;
    buddy.classList.remove('jump'); void buddy.offsetWidth; buddy.classList.add('jump');
    if (say) {
      say.textContent = LINES[(n - 1) % LINES.length];
      say.classList.add('on');
      clearTimeout(sayTimer); sayTimer = setTimeout(() => say.classList.remove('on'), 2800);
    }
    const scene = $('#scene');
    if (scene) {
      scene.classList.add('played');
      if (moving()) confetti(scene, 18);
    }
    try { navigator.vibrate?.(30); } catch { /* ไม่เป็นไร */ }
  });
}

/* ---------- แถบรอยเท้าบอกว่าเลื่อนไปถึงไหน + เงาหัวเว็บ ---------- */
const trail = $('#trail'), head = $('#head');
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  if (trail) trail.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
  if (head) head.classList.toggle('lifted', scrollY > 8);
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- หน้าเครดิต: Interactive Donut Chart + Search + Filter Chips + Copy Citation + Star Rating ---------- */
const DONUT_META = [
  { pct: '50%', lbl: 'เวชปฏิบัติ' },
  { pct: '35%', lbl: 'ภาครัฐไทย' },
  { pct: '15%', lbl: 'มาตรฐานเปิด' },
];
const donutSegs = [...document.querySelectorAll('[data-dseg]')];
if (donutSegs.length) {
  const pctEl = $('#donutPct');
  const lblEl = $('#donutLbl');
  const setDonut = (idx) => {
    const info = DONUT_META[idx] || DONUT_META[0];
    if (pctEl) pctEl.textContent = info.pct;
    if (lblEl) lblEl.textContent = info.lbl;
    donutSegs.forEach((el) => el.classList.toggle('is-active', Number(el.dataset.dseg) === idx));
  };
  donutSegs.forEach((el) => {
    const idx = Number(el.dataset.dseg);
    el.addEventListener('mouseenter', () => setDonut(idx));
    el.addEventListener('click', () => setDonut(idx));
    el.addEventListener('focus', () => setDonut(idx));
  });
}

const credSearch = $('#credSearch');
const credClear = $('#credClear');
const credCount = $('#credCount');
const credEmpty = $('#credEmpty');
const credSections = [...document.querySelectorAll('[data-csec]')];
const credChips = [...document.querySelectorAll('[data-ccat]')];
if (credSections.length) {
  let activeCat = 'all';
  const applyCredFilter = () => {
    const q = (credSearch?.value || '').trim().toLowerCase();
    if (credClear) credClear.classList.toggle('on', q.length > 0);
    let shown = 0;
    credSections.forEach((sec) => {
      const catOk = activeCat === 'all' || sec.dataset.csec === activeCat;
      const txtOk = !q || sec.textContent.toLowerCase().includes(q);
      const vis = catOk && txtOk;
      sec.hidden = !vis;
      if (vis) shown += 1;
    });
    if (credCount) credCount.textContent = `${shown} หมวด`;
    if (credEmpty) credEmpty.hidden = shown > 0;
  };
  credSearch?.addEventListener('input', applyCredFilter);
  credClear?.addEventListener('click', () => {
    if (credSearch) { credSearch.value = ''; credSearch.focus(); }
    applyCredFilter();
  });
  credChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      activeCat = chip.dataset.ccat || 'all';
      credChips.forEach((c) => c.classList.toggle('active', c === chip));
      applyCredFilter();
    });
  });
  $('#credResetBtn')?.addEventListener('click', () => {
    activeCat = 'all';
    if (credSearch) credSearch.value = '';
    credChips.forEach((c) => c.classList.toggle('active', c.dataset.ccat === 'all'));
    applyCredFilter();
  });
}

document.querySelectorAll('[data-copy-cite]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const txt = btn.dataset.copyCite || '';
    const span = btn.querySelector('span');
    const orig = span?.textContent || 'คัดลอกอ้างอิง';
    const done = () => {
      btn.classList.add('copied');
      if (span) span.textContent = 'คัดลอกแล้ว!';
      toast('คัดลอกข้อความอ้างอิงเรียบร้อยแล้วค่ะ');
      setTimeout(() => {
        btn.classList.remove('copied');
        if (span) span.textContent = orig;
      }, 2200);
    };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(txt).then(done).catch(done);
    else done();
  });
});

const cstars = [...document.querySelectorAll('.cstar')];
if (cstars.length) {
  const labels = ['ต้องปรับปรุงข้อมูลเพิ่ม', 'พอเข้าใจเบื้องต้น', 'ข้อมูลชัดเจนดี', 'ละเอียดและตรวจสอบง่ายมาก', 'ครบถ้วนยอดเยี่ยมเลย!'];
  const msgEl = $('#credRateMsg');
  let locked = 0;
  const paint = (hv = 0) => {
    const n2 = hv || locked;
    cstars.forEach((s, i) => s.classList.toggle('lit', i < n2));
    if (msgEl) msgEl.textContent = n2 ? `${n2}/5 ดาว · ${labels[n2 - 1]}` : 'แตะเลือกดาว 1–5 เพื่อช่วยทีมปรับปรุงเอกสาร';
  };
  cstars.forEach((star) => {
    const v = Number(star.dataset.cstar);
    star.addEventListener('mouseenter', () => paint(v));
    star.addEventListener('mouseleave', () => paint(0));
    star.addEventListener('click', () => {
      locked = v;
      star.classList.remove('pop');
      void star.offsetWidth;
      star.classList.add('pop');
      paint(0);
      toast(`ขอบคุณสำหรับคะแนน ${v} ดาวค่ะ!`);
    });
  });
}

initPwa();
