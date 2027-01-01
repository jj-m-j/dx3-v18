// 新余学院宣传片 — 20 scenes on one paused GSAP master timeline.
// Deterministic: window.__seek(t) renders the exact frame for time t.

import { C, SEQ, img, COLLEGES, VENUES, TIMELINE, MOSAIC, ROUTES, HUB, STATS, MOTTO, BEATS } from './data.js';
import { GATE_PATHS, GATE_W, GATE_H } from './gatepaths.js';
import { EMBLEM_PATHS, EMBLEM_W, EMBLEM_H, EMBLEM_CX, EMBLEM_CY, EMBLEM_R } from './emblempaths.js';
import { COPY } from './copy.js';

const gsap = window.gsap;
const FPS = 30;
const FRAMES = 1165;
const DUR = FRAMES / FPS;
const SVGNS = 'http://www.w3.org/2000/svg';

const stage = document.getElementById('stage');
const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } });

/* ------------------------------------------------------------------ utils */
function add(parent, tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  parent.appendChild(e);
  return e;
}
function svg(tag, attrs, parent) {
  const e = document.createElementNS(SVGNS, tag);
  if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
function svgRoot(parent, vb, cls) {
  const s = svg('svg', { viewBox: vb }, parent);
  if (cls) s.setAttribute('class', cls);
  return s;
}
function stext(parent, x, y, str, o) {
  const t = svg('text', Object.assign({ x, y }, o), parent);
  t.textContent = str;
  return t;
}
const MONO = { 'font-family': 'JetBrains Mono', 'letter-spacing': 2 };
const SANS = { 'font-family': 'Noto Sans SC' };
const SERIF = { 'font-family': 'Noto Serif SC' };

function lcg(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

/* per-frame hooks: (t) => void | Promise */
const FRAMEJOBS = [];
const FONTJOBS = [];
const pendingImgs = new Set();
const SCENES = [];
function setSrc(im, url) {
  if (im._u === url) return;
  im._u = url;
  im.src = url;
  pendingImgs.add(im);
}
function seqUrl(name, t0, rate = FPS) {
  const s = SEQ[name];
  return (t) => {
    const k = Math.max(0, Math.min(s.n - 1, Math.round((t - t0) * rate)));
    return `${s.dir}/f_${String(k + 1).padStart(3, '0')}.jpg`;
  };
}
function loadImg(url) {
  const im = new Image();
  im.src = url;
  return im.decode().then(() => im, () => im);
}
async function settleImgs() {
  if (!pendingImgs.size) return;
  const list = [...pendingImgs];
  pendingImgs.clear();
  await Promise.all(list.map((im) => im.decode().catch(() => {})));
}

function scene(id, t0, t1, xin = 0.1) {
  const s = add(stage, 'div', 'scene');
  s.id = id;
  s._t0 = t0;
  s._t1 = t1;
  s.style.transformOrigin = '50% 50%';
  s.style.scale = '1';
  SCENES.push(s);
  if (xin > 0) {
    gsap.set(s, { opacity: 0 });
    tl.set(s, { autoAlpha: 1 }, t0 - xin);
    tl.to(s, { opacity: 1, duration: xin, ease: 'none' }, t0 - xin);
  } else {
    tl.set(s, { autoAlpha: 1 }, t0);
  }
  tl.set(s, { autoAlpha: 0 }, t1);
  return s;
}

function hud(parent, t0, o = {}) {
  const d = add(parent, 'div', 'hud' + (o.dark ? ' dark' : ''));
  const bt = add(d, 'div', 'bar t');
  const bb = add(d, 'div', 'bar b');
  add(d, 'div', 'lb tl', o.tl ?? `${COPY.abbr} <b>/</b> ${COPY.year}`);
  add(d, 'div', 'lb tr', o.tr ?? COPY.nameCn);
  add(d, 'div', 'lb bl', o.bl ?? COPY.nameEn);
  add(d, 'div', 'lb br', o.br ?? '');
  gsap.set([bt, bb], { scaleX: 0, transformOrigin: '0 50%' });
  tl.to([bt, bb], { scaleX: 1, duration: 0.5, ease: 'power2.out' }, t0);
  gsap.set(d, { opacity: 0 });
  tl.to(d, { opacity: 1, duration: 0.3 }, t0);
  return d;
}

function ecg(parent, t0, t1, bp) {
  const s = svgRoot(parent, '0 0 1920 40', 'ecg');
  s.setAttribute('overflow', 'visible');
  const d = `M-320 20H${bp - 96}L${bp - 72} 20L${bp - 60} 12L${bp - 48} 20H${bp - 34}` +
            `L${bp - 20} 36L${bp - 6} 2L${bp + 8} 40L${bp + 22} 20H${bp + 48}L${bp + 60} 13L${bp + 74} 20H2240`;
  svg('path', { d }, s);
  gsap.set(s, { x: -150 });
  tl.to(s, { x: 150, duration: t1 - t0 }, t0);
  return s;
}

/* crisp vector emblem: disc + artwork that can be any colour.
   The artwork contours must live in ONE path (evenodd) or the holes fill in. */
function emblem(parent, size, o = {}) {
  const s = svg('svg', {
    viewBox: `0 0 ${EMBLEM_W} ${EMBLEM_H}`, width: size, height: size, class: o.cls || 'emblem-svg',
  }, parent);
  const g = svg('g', { transform: `translate(${540 - EMBLEM_CX} ${540 - EMBLEM_CY})` }, s);
  const disc = svg('circle', { cx: EMBLEM_CX, cy: EMBLEM_CY, r: EMBLEM_R, fill: o.disc ?? '#fff' }, g);
  const art = svg('g', { fill: o.art ?? '#141416' }, g);
  const ps = [];
  if (o.draw) {
    const sg = svg('g', { fill: 'none', stroke: o.art ?? '#141416', 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
    EMBLEM_PATHS.forEach((d) => {
      const p = svg('path', { d, pathLength: 1, 'stroke-dasharray': 1, 'stroke-dashoffset': 1 }, sg);
      ps.push(p);
    });
  }
  const fill = svg('path', { d: EMBLEM_PATHS.join(''), 'fill-rule': 'evenodd' }, art);
  return { s, g, disc, art, ps, fill };
}

function emblem3d(parent, size, o = {}) {
  const w = add(parent, 'div', 'emwrap');
  w.style.cssText = `width:${size}px;height:${size}px;margin:${-size / 2}px 0 0 ${-size / 2}px`;
  const e = emblem(w, size, o);
  return Object.assign(e, { w });
}

const CURSOR = (c) => `<svg viewBox="0 0 26 26" width="34" height="34"><path d="M4 2.5L4 21.5L9.2 16.8L12.8 24.6L16 23.1L12.4 15.4L19 15.4Z" fill="${c || '#fff'}" stroke="#141416" stroke-width="1.3" stroke-linejoin="round"/></svg>`;

/* cursor drag-select: the marquee grows under the cursor and the block is revealed */
function drag(s, o) {
  const [x, y, w, h] = o.rect;
  const blk = o.blk;
  const cur = add(s, 'div', 'cur', CURSOR(o.color));
  const marq = add(s, 'div', 'marq ' + o.cls);
  marq.style.left = x + 'px';
  marq.style.top = y + 'px';
  const tag = add(marq, 'div', 'tag', `<span>${o.tag}</span>`);
  if (o.tagSide === 'l') { tag.style.left = 'auto'; tag.style.right = '8px'; }

  const i0 = `inset(${y}px ${1920 - x}px ${1080 - y}px ${x}px)`;
  const i1 = `inset(${y}px ${1920 - x - w}px ${1080 - y - h}px ${x}px)`;
  gsap.set(blk, { clipPath: i0 });
  tl.to(blk, { clipPath: i1, duration: o.dur, ease: 'power2.out' }, o.t);

  gsap.set(marq, { width: 0, height: 0, opacity: 0 });
  tl.set(marq, { opacity: 1 }, o.t);
  tl.to(marq, { width: w, height: h, duration: o.dur, ease: 'power2.out' }, o.t);
  tl.to(marq, { opacity: 0, duration: 0.22 }, o.t + o.dur + 0.12);

  gsap.set(cur, { x: x - 30, y: y - 26, opacity: 0 });
  tl.to(cur, { opacity: 1, duration: 0.1 }, o.t - 0.16);
  tl.to(cur, { x: x, y: y, duration: 0.16, ease: 'power2.out' }, o.t - 0.16);
  tl.to(cur, { x: x + w, y: y + h, duration: o.dur, ease: 'power2.out' }, o.t);
  tl.to(cur, { opacity: 0, duration: 0.18 }, o.t + o.dur + 0.16);
  return { cur, marq };
}

/* a flock of cursors streaking across the frame */
function swarm(s, t0, t1, n, seed) {
  const rnd = lcg(seed);
  for (let i = 0; i < n; i++) {
    const side = Math.floor(rnd() * 4);
    const from = side === 0 ? [-80, rnd() * 1080] : side === 1 ? [2000, rnd() * 1080]
      : side === 2 ? [rnd() * 1920, -80] : [rnd() * 1920, 1160];
    const to = [180 + rnd() * 1560, 130 + rnd() * 820];
    const st = t0 + rnd() * (t1 - t0) * 0.6;
    const dur = 0.42 + rnd() * 0.3;
    const col = ['#F0568C', '#4C9BE8', '#E5A93B', '#A882E8', '#37C98B', '#E0483E'][i % 6];
    for (let k = 3; k >= 0; k--) {
      const c = add(s, 'div', 'sw', CURSOR(col));
      c.style.opacity = '0';
      gsap.set(c, { x: from[0], y: from[1] });
      const d = st + k * 0.035;
      tl.to(c, { x: to[0], y: to[1], duration: dur, ease: 'power2.out' }, d);
      tl.to(c, { opacity: k === 0 ? 1 : 0.16 * (4 - k), duration: 0.08 }, d);
      tl.to(c, { opacity: 0, duration: 0.16 }, d + dur - 0.1);
    }
  }
}

/* ================================================================ S01 0.000–2.767 */
{
  const s = scene('s01', 0, 2.767);
  const cuts = COPY.s01.cuts;
  cuts.forEach(([n, a, b]) => {
    const d = add(s, 'div', 'shot');
    const im = add(d, 'img');
    const f = seqUrl(n, a);
    FRAMEJOBS.push((t) => { if (t >= a - 0.04 && t < b + 0.04) setSrc(im, f(t)); });
    tl.set(d, { opacity: 1 }, a);
    tl.set(d, { opacity: 0 }, b);
    gsap.set(im, { scale: 1.12 });
    tl.to(im, { scale: 1.0, duration: b - a, ease: 'power1.out' }, a);
  });
  add(s, 'div', 'veil');
  const ring = add(s, 'div', 'ring');
  const ring2 = add(s, 'div', 'ring');
  const em = emblem3d(s, COPY.s01.emblemSize, { disc: 'none', art: '#ffffff' });
  gsap.set(em.w, { opacity: 0, scale: 0.36, rotationY: -26, rotationX: 10, transformPerspective: 1400 });
  tl.to(em.w, { opacity: 1, duration: 0.1 }, 0);
  tl.to(em.w, { scale: 0.5, duration: 0.22, ease: 'back.out(2)' }, 0.02);
  tl.to(em.w, { scale: 0.58, rotationY: 18, rotationX: -6, duration: 0.34, ease: 'power2.inOut' }, 0.5);
  tl.to(em.w, { scale: 0.7, rotationY: -10, rotationX: 4, duration: 0.4, ease: 'power2.inOut' }, 0.95);
  tl.to(em.w, { scale: 0.83, rotationY: 6, rotationX: -2, duration: 0.4, ease: 'power2.inOut' }, 1.45);
  tl.to(em.w, { scale: 0.95, rotationY: -3, rotationX: 1, duration: 0.4, ease: 'power2.inOut' }, 1.95);
  tl.to(em.w, { scale: 1.06, rotationY: 0, rotationX: 0, duration: 0.4, ease: 'power2.out' }, 2.36);
  gsap.set([ring, ring2], { scale: 1, opacity: 0 });
  tl.set(ring, { opacity: 0.85 }, 0);
  tl.to(ring, { scale: 2.6, opacity: 0, duration: 2.767, ease: 'power2.out' }, 0);
  tl.set(ring2, { opacity: 0.6 }, 0.5);
  tl.to(ring2, { scale: 1.9, opacity: 0, duration: 1.7, ease: 'power2.out' }, 0.5);
}

/* ================================================================ S02 2.767–4.733 */
{
  const s = scene('s02', 2.767, 4.733);
  const B = COPY.s02.B;
  const spec = COPY.s02.cards;
  spec.forEach((c, i) => {
    const a = B[i], b = B[i + 1];
    const d = add(s, 'div', 'card ' + (c.c ? 'dark' : 'cream'));
    add(d, 'div', 'rules', '<i></i><i></i><i></i><i></i><i></i>');
    if (c.type === 'search') {
      add(d, 'div', 'search', `<i class="mag"></i><span class="q">${COPY.nameCn}</span><span class="h">${COPY.s02.search.hint}</span>`);
      add(d, 'div', 'cap', COPY.s02.search.cap);
    } else if (c.type === 'tab') {
      add(d, 'div', 'tab');
      const mb = add(d, 'div', 'minibox');
      add(mb, 'div', 'cap');
      const bd = add(mb, 'div', 'bd');
      add(bd, 'div', 'cn', COPY.nameCn);
      add(bd, 'div', 'en', COPY.s02.tab.en);
    } else {
      const box = c.type === 'frame' ? add(add(d, 'div', 'frame'), 'div', 'mid') : add(d, 'div', 'mid');
      if (c.type === 'bar') add(box, 'div', 'barline', c.k);
      else add(box, 'div', 'kicker', c.k);
      if (c.type === 'sweep') add(d, 'div', 'sweep');
      const row = add(box, 'div', 'row3');
      add(row, 'span', 'l', c.l);
      add(row, 'em', 'nm', COPY.nameCn);
      add(row, 'span', 'r', c.r);
      add(box, 'div', 'sub', c.s);
    }
    ecg(d, a, b, 880 + i * 62);
    tl.set(d, { opacity: 1 }, a);
    tl.set(d, { opacity: 0 }, b);
  });
}

/* ================================================================ S03 4.733–6.100 */
{
  const s = scene('s03', 4.733, 6.1);
  const wm = emblem(s, 1100, { disc: 'none', art: C.accent });
  wm.s.setAttribute('class', 'emblem-svg emblem-wm');
  const ab = add(s, 'div', 'abbr');
  const L = COPY.abbr.split('').map((ch) => add(ab, 'span', null, ch));
  const full = add(s, 'div', 'full');
  const chars = COPY.nameEn.split('').map((ch) => add(full, 'span', null, ch === ' ' ? '&nbsp;' : ch));
  const caret = add(full, 'i', 'caret');
  const cn = add(s, 'div', 'cn', COPY.nameCn);
  const wl = add(s, 'div', 'wing l');
  const wr = add(s, 'div', 'wing r');
  hud(s, 4.733, { br: COPY.s03.br });

  gsap.set(wm.s, { scale: 1, opacity: 0 });
  tl.to(wm.s, { opacity: 0.07, duration: 0.22 }, 4.733);
  tl.to(wm.s, { scale: 1.14, duration: 1.367, ease: 'none' }, 4.733);

  gsap.set(ab, { opacity: 0 });
  const LF = L[0], LB = L[L.length - 1];
  gsap.set([LF, LB], { x: (i) => (i === 0 ? -20 : 20) });
  tl.to(ab, { opacity: 1, duration: 0.12 }, 4.85);
  tl.to(LF, { x: -COPY.s03.abbrGap, duration: 0.42, ease: 'power3.out' }, 4.85);
  tl.to(LB, { x: COPY.s03.abbrGap, duration: 0.42, ease: 'power3.out' }, 4.85);
  tl.to(ab, { opacity: 0, duration: 0.12 }, 5.5);

  gsap.set(full, { opacity: 0 });
  tl.set(full, { opacity: 1 }, 5.52);
  gsap.set(chars, { opacity: 0 });
  gsap.set(caret, { opacity: 0 });
  tl.set(caret, { opacity: 1 }, 5.52);
  FONTJOBS.push(() => {
    const n = chars.length;
    const dt = 0.42 / n;
    chars.forEach((sp, i) => {
      const t = 5.54 + i * dt;
      tl.set(sp, { opacity: 1 }, t);
      tl.set(caret, { x: sp.offsetLeft + sp.offsetWidth + 8 }, t);
    });
  });
  gsap.set(cn, { opacity: 0 });
  tl.to(cn, { opacity: 1, duration: 0.26 }, 5.26);
  gsap.set([wl, wr], { scaleX: 0 });
  tl.to([wl, wr], { scaleX: 1, duration: 0.4, ease: 'power2.out' }, 5.26);
}

/* ================================================================ S04 6.100–7.267 */
{
  const s = scene('s04', 6.1, 7.267);
  hud(s, 6.1, { br: COPY.s04.br });
  add(s, 'div', 'sec', COPY.s04.sec);
  const list = add(s, 'div', 'list');
  const items = VENUES.map((v) => {
    const it = add(list, 'div', 'it');
    const hi = add(it, 'div', 'hi');
    const no = add(it, 'div', 'no', v.no);
    const c = add(it, 'div', 'cn', v.cn);
    const e = add(it, 'div', 'en', v.en);
    const arr = add(it, 'div', 'arr', '→');
    return { hi, no, cn: c, en: e, arr };
  });
  const pic = add(s, 'div', 'pic');
  const ph = add(pic, 'div', 'ph');
  const imgs = VENUES.map((v) => { const im = add(ph, 'img'); im.src = v.img; return im; });
  const caps = VENUES.map((v) => add(pic, 'div', 'cap', `<i></i><span>${v.cap}</span><em>${v.no} / 04</em>`));

  const SW = [6.1, 6.267, 6.533, 6.767, 7.033, 7.267];
  const ACT = [0, 1, 2, 3, 0];
  const ON = { hi: 1, arr: 1, cn: '#ffffff', en: 'rgba(255,255,255,.78)', no: 'rgba(255,255,255,.8)' };
  const OFF = { hi: 0, arr: 0, cn: '#9A958A', en: '#B4AEA2', no: '#8B8679' };
  for (let k = 0; k < 5; k++) {
    const a = SW[k], b = SW[k + 1], idx = ACT[k];
    const it = items[idx];
    for (const key of ['hi', 'arr', 'cn', 'en', 'no']) {
      tl.set(it[key], { [key === 'hi' || key === 'arr' ? 'opacity' : 'color']: ON[key] }, a);
      tl.set(it[key], { [key === 'hi' || key === 'arr' ? 'opacity' : 'color']: OFF[key] }, b);
    }
    tl.set(imgs[idx], { opacity: 1 }, a);
    tl.set(imgs[idx], { opacity: 0 }, b);
    tl.set(caps[idx], { opacity: 1 }, a);
    tl.set(caps[idx], { opacity: 0 }, b);
    if (k < 4) {
      gsap.set(imgs[idx], { scale: 1.08 });
      tl.to(imgs[idx], { scale: 1.0, duration: b - a }, a);
    }
  }
  gsap.set(pic, { opacity: 0, y: 30 });
  tl.to(pic, { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }, 6.1);
  gsap.set(list, { opacity: 0, x: -30 });
  tl.to(list, { opacity: 1, x: 0, duration: 0.22, ease: 'power2.out' }, 6.1);
}

/* ================================================================ S05 7.267–9.067 */
{
  const T0 = 7.267, T1 = 9.067;
  const s = scene('s05', T0, 9.2, 0);
  const halo = add(s, 'div', 'halo');
  const ringA = add(s, 'div', 'ringA');
  const big = emblem3d(s, COPY.s05.emblemSize, { disc: '#fff', art: C.accent, draw: true });
  const w = add(s, 'img', 'wm');
  w.src = img(COPY.s05.wordmark);

  // line-draw the emblem artwork, then fill it
  gsap.set(big.fill, { opacity: 0 });
  big.ps.forEach((p, i) => {
    const t = T0 + 0.1 + (i / big.ps.length) * 0.5;
    tl.to(p, { attr: { 'stroke-dashoffset': 0 }, duration: 0.34, ease: 'power2.out' }, t);
  });
  tl.to(big.fill, { opacity: 1, duration: 0.22, ease: 'power1.out' }, T0 + 0.84);
  tl.to(big.ps, { opacity: 0, duration: 0.22, ease: 'power1.out' }, T0 + 0.84);

  // pop / tilt entrance
  gsap.set(big.w, { opacity: 0, scale: 0.3, rotationY: -26, rotationX: 10, transformPerspective: 1400 });
  tl.to(big.w, { opacity: 1, duration: 0.1 }, T0);
  tl.to(big.w, { scale: 0.62, duration: 0.18, ease: 'back.out(2.2)' }, T0 + 0.02);
  tl.to(big.w, { scale: 0.7, rotationY: 18, rotationX: -6, duration: 0.22, ease: 'power2.inOut' }, T0 + 0.34);
  tl.to(big.w, { scale: 0.88, rotationY: -10, rotationX: 4, duration: 0.24, ease: 'power2.inOut' }, T0 + 0.62);
  tl.to(big.w, { scale: 1.0, rotationY: 0, rotationX: 0, duration: 0.3, ease: 'power2.out' }, T0 + 0.92);

  gsap.set(halo, { scale: 0.4, opacity: 0 });
  tl.to(halo, { scale: 1, opacity: 1, duration: 0.5, ease: 'power2.out' }, T0);
  gsap.set(ringA, { scale: 0.9, opacity: 0, rotation: 0 });
  tl.to(ringA, { opacity: 1, duration: 0.3 }, T0 + 0.2);
  tl.to(ringA, { scale: 1.5, opacity: 0, rotation: 90, duration: 1.2, ease: 'power2.out' }, T0 + 0.2);

  // the emblem slides left and the wordmark slides out from behind it
  tl.to(big.w, { scale: COPY.s05.lockScale, x: COPY.s05.lockX, duration: 0.38, ease: 'power3.inOut' }, T0 + 1.0);
  gsap.set(w, { clipPath: 'inset(0% 100% 0% 0%)', x: -80 });
  tl.to(w, { clipPath: 'inset(0% 0% 0% 0%)', x: 0, duration: 0.42, ease: 'power3.out' }, T0 + 1.2);
}

/* ================================================================ S06 9.067–10.467 */
{
  const s = scene('s06', 9.067, 10.86, 0);
  tl.set(s, { autoAlpha: 1 }, 9.0);
  gsap.set(s, { y: 1080 });
  tl.to(s, { y: 0, duration: 0.38, ease: 'power3.out' }, 9.0);
  const win = add(s, 'div', 'win');
  add(win, 'div', 'hd', `<i></i><i></i><i></i><span>${COPY.s06.winTitle}</span>`);
  add(win, 'div', 'rule');
  add(s, 'div', 'sbox', `<i></i><b>${COPY.s06.sbox.cn}</b><span>${COPY.s06.sbox.en}</span>`);
  const q = add(s, 'div', 'q');
  add(q, 'em', null, '›');
  const type = add(q, 'b', 'type', COPY.s06.query);
  const caret = add(q, 'i', 'caret');
  const rows = add(s, 'div', 'rows');
  const R = COPY.s06.rows
.map(([k, v, g]) => {
    const r = add(rows, 'div', 'row');
    add(r, 'span', null, k);
    add(r, 'b', g ? 'g' : null, v);
    return r;
  });
  add(s, 'div', 'foot', `<i></i>${COPY.s06.foot}`);
  const back = add(s, 'div', 'back');
  const bim = add(back, 'img');
  bim.src = img(COPY.s06.backImg);
  const paper = add(s, 'div', 'paper');
  add(paper, 'div', 'band', `<b>${COPY.s06.paper.band.cn}</b><span>${COPY.s06.paper.band.en}</span>`);
  const fig = add(paper, 'div', 'fig');
  const f = svgRoot(fig, '0 0 484 264');
  const BARS = COPY.s06.paper.bars;
  const BMAX = COPY.s06.paper.barMax;
  stext(f, 4, 16, COPY.s06.paper.figTitle, Object.assign({ 'font-size': 11, fill: '#8B8679' }, MONO));
  BARS.forEach(([lab, v, hot], i) => {
    const y = 40 + i * 54;
    stext(f, 4, y + 13, lab, Object.assign({ 'font-size': 15, fill: '#5A564C' }, SANS));
    const w = Math.round((v / BMAX) * 300);
    svg('rect', { x: 4, y: y + 22, width: 300, height: 10, fill: '#EAE5D9' }, f);
    const bar = svg('rect', { x: 4, y: y + 22, width: w, height: 10, fill: hot ? C.accent : '#8B8679' }, f);
    stext(f, 316, y + 32, String(v), Object.assign({ 'font-size': 18, 'font-weight': 700, fill: '#141416' }, MONO));
    gsap.set(bar, { attr: { width: 0 } });
    tl.to(bar, { attr: { width: w }, duration: 0.36, ease: 'power2.out' }, 10.0 + i * 0.05);
  });
  add(paper, 'div', 'bd', `<b>${COPY.s06.paper.body.cn}</b><span>${COPY.s06.paper.body.sub}</span><em>${COPY.s06.paper.body.src}</em>`);

  gsap.set(win, { opacity: 0, y: 40 });
  tl.to(win, { opacity: 1, y: 0, duration: 0.26, ease: 'power3.out' }, 9.067);
  gsap.set(caret, { opacity: 0 });
  tl.set(caret, { opacity: 1 }, 9.2);
  tl.set(caret, { opacity: 0 }, 9.74);
  FONTJOBS.push(() => {
    const w = type.getBoundingClientRect().width;
    gsap.set(type, { width: 0 });
    tl.to(type, { width: w, duration: 0.5, ease: 'none' }, 9.22);
  });
  R.forEach((r, i) => {
    gsap.set(r, { opacity: 0, x: -24 });
    tl.to(r, { opacity: 1, x: 0, duration: 0.22, ease: 'power2.out' }, 9.56 + i * 0.14);
  });
  gsap.set(back, { opacity: 0, x: 120, rotation: 5 });
  tl.to(back, { opacity: 1, x: 0, rotation: 3, duration: 0.34, ease: 'power3.out' }, 9.82);
  gsap.set(paper, { opacity: 0, x: 520, rotation: 12, scale: 0.9 });
  tl.to(paper, { opacity: 1, x: 0, rotation: -3, scale: 1, duration: 0.32, ease: 'power3.out' }, 9.94);
}

/* ================================================================ S07 10.467–12.800 — galaxy */
{
  const T0 = 10.467, T1 = 12.8;
  const s = scene('s07', T0, T1, 0);
  gsap.set(s, { opacity: 0 });
  tl.to(s, { opacity: 1, duration: 0.36, ease: 'none' }, T0);
  const cv = add(s, 'canvas');
  cv.width = 1920;
  cv.height = 1080;
  const g = cv.getContext('2d');
  const CX = 960, CY = 540;
  const rnd = lcg(20260908);

  const DISK = [];
  for (let i = 0; i < 3000; i++) {
    const arm = i % 2;
    const r = 26 + 560 * Math.pow(rnd(), 0.6);
    const a = arm * Math.PI + r * 0.0072 + (rnd() - 0.5) * (0.42 + r * 0.0014);
    DISK.push({ r, a, s: 0.35 + rnd() * rnd() * 2.3, al: 0.22 + rnd() * 0.78, ph: rnd() * 6.283, c: rnd() });
  }
  const FIELD = [];
  for (let i = 0; i < 520; i++) {
    FIELD.push({ x: rnd() * 1920, y: rnd() * 1080, s: 0.3 + rnd() * 1.1, al: 0.12 + rnd() * 0.5, ph: rnd() * 6.283 });
  }
  const NEB = [
    [CX - 150, CY - 40, 520, 'rgba(10,64,150,.30)'],
    [CX + 210, CY + 60, 460, 'rgba(233,200,139,.20)'],
    [CX - 40, CY + 120, 380, 'rgba(76,110,180,.16)'],
  ];

  const draw = (u) => {
    g.globalCompositeOperation = 'source-over';
    g.fillStyle = '#05080C';
    g.fillRect(0, 0, 1920, 1080);
    g.globalCompositeOperation = 'lighter';
    for (const [x, y, r, c] of NEB) {
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, c);
      gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr;
      g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    for (const st of FIELD) {
      const tw = 0.7 + 0.3 * Math.sin(u * 2.4 + st.ph);
      g.fillStyle = `rgba(232,228,218,${(st.al * tw).toFixed(3)})`;
      g.fillRect(st.x, st.y, st.s, st.s);
    }
    for (const st of DISK) {
      const a = st.a + u * (0.16 - st.r * 0.00016);
      const px = Math.cos(a) * st.r, py = Math.sin(a) * st.r;
      const x = CX + px * 1.42, y = CY + py * 0.6;
      if (x < -4 || x > 1924 || y < -4 || y > 1084) continue;
      const tw = 0.72 + 0.28 * Math.sin(u * 3.1 + st.ph);
      const fall = 1 - Math.min(1, st.r / 720) * 0.55;
      const al = st.al * tw * fall;
      const col = st.c < 0.2 ? '250,232,184' : st.c < 0.34 ? '107,169,255' : st.c < 0.5 ? '150,190,255' : '232,228,218';
      g.fillStyle = `rgba(${col},${al.toFixed(3)})`;
      g.beginPath();
      g.arc(x, y, st.s * (1 + 0.5 * Math.exp(-st.r / 160)), 0, 6.2832);
      g.fill();
    }
    const core = g.createRadialGradient(CX, CY, 0, CX, CY, 300);
    core.addColorStop(0, 'rgba(255,246,224,.95)');
    core.addColorStop(0.12, 'rgba(250,232,184,.55)');
    core.addColorStop(0.45, 'rgba(10,64,150,.20)');
    core.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = core;
    g.fillRect(CX - 300, CY - 300, 600, 600);
    g.globalCompositeOperation = 'source-over';
  };
  FRAMEJOBS.push((t) => { if (t >= T0 - 0.05 && t <= T1 + 0.05) draw(t - T0); });

  const sv = svgRoot(s, '0 0 1920 1080');
  const rings = svg('g', { fill: 'none', stroke: '#1E2A38', 'stroke-width': 1.2, 'stroke-dasharray': '3 10' }, sv);
  [[340, 150], [560, 250], [800, 350], [1040, 460]].forEach(([rx, ry]) =>
    svg('ellipse', { cx: CX, cy: CY, rx, ry }, rings));
  const lines = svg('g', { stroke: '#3A4658', 'stroke-width': 1.3 }, sv);

  const POS = COPY.s07.nodePos;
  const DC = ['g', 'y', 'b', 'w'];
  const lay = add(s, 'div', 'lay');
  const nodes = COLLEGES.map((c, i) => {
    const [x, y, side] = POS[i];
    const ln = svg('line', { x1: CX, y1: CY, x2: x, y2: y, pathLength: 1, 'stroke-dasharray': 1, 'stroke-dashoffset': 1 }, lines);
    const n = add(lay, 'div', 'node' + (side === 'l' ? ' left' : '') + (c.hot ? ' hot' : ''));
    n.style.left = x + 'px';
    n.style.top = y + 'px';
    if (c.hot) add(n, 'div', 'foc', COPY.s07.focus);
    add(n, 'div', 'd ' + (c.hot ? 'g' : DC[i % 4]));
    const bx = add(n, 'div', 'bx');
    add(bx, 'b', null, c.name);
    add(bx, 'span', null, c.tag);
    return { n, ln };
  });
  const hub = add(s, 'div', 'hub');
  add(hub, 'div', 'pt');
  add(hub, 'div', 'cn', COPY.nameCn);
  add(hub, 'div', 'en', COPY.s07.hubEn);
  const tlb = add(s, 'div', 'tl');
  add(tlb, 'div', 'a', COPY.s07.tlA);
  add(tlb, 'div', 'b', COPY.s07.tlB);

  gsap.set(cv, { opacity: 0 });
  tl.to(cv, { opacity: 1, duration: 0.4 }, T0);
  gsap.set(sv, { opacity: 0 });
  tl.to(sv, { opacity: 1, duration: 0.5 }, T0 + 0.1);
  gsap.set(hub, { opacity: 0, scale: 0.6 });
  tl.to(hub, { opacity: 1, scale: 1, duration: 0.4, ease: 'power3.out' }, T0 + 0.12);
  gsap.set(tlb, { opacity: 0, y: -16 });
  tl.to(tlb, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }, T0 + 0.2);
  nodes.forEach(({ n, ln }, i) => {
    const t = T0 + 0.42 + i * 0.085;
    tl.to(ln, { attr: { 'stroke-dashoffset': 0 }, duration: 0.32, ease: 'power2.out' }, t);
    gsap.set(n, { opacity: 0, scale: 0.6, transformOrigin: '0 0' });
    tl.to(n, { opacity: 1, scale: 1, duration: 0.26, ease: 'power2.out' }, t + 0.16);
  });
  tl.to(lay, { scale: 1.04, duration: 1.2, ease: 'sine.inOut', transformOrigin: '960px 540px' }, T0 + 1.2);
}

/* ================================================================ S08 12.800–14.900 — cursor swarm */
{
  const s = scene('s08', 12.8, 14.9);
  const win = add(s, 'div', 'win');
  add(s, 'div', 'hd', `<b>${COPY.s08.hd.cn}</b><span>${COPY.s08.hd.tags.map((t) => `<i>${t}</i>`).join('')}</span>`);
  add(s, 'div', 'rule');

  const b1 = add(s, 'div', 'blk');
  add(b1, 'div', 'kick', COPY.s08.kick);
  add(b1, 'div', 'tt', COPY.s08.title);
  const b2 = add(s, 'div', 'blk');
  add(b2, 'div', 'st', COPY.s08.st);
  add(b2, 'div', 'by', COPY.s08.by);
  const b3 = add(s, 'div', 'blk');
  add(b3, 'div', 'pill', COPY.s08.pill);
  const b4 = add(s, 'div', 'blk');
  const figw = add(b4, 'div', 'figw');
  const f = svgRoot(figw, '0 0 980 554');
  stext(f, 60, 58, COPY.s08.figTitle, Object.assign({ 'font-size': 15, fill: '#8B8679' }, MONO));
  svg('line', { x1: 60, y1: 76, x2: 920, y2: 76, stroke: '#E6E1D6', 'stroke-width': 1 }, f);
  const cx = 250, cy = 300, r = 128, C0 = 2 * Math.PI * r;
  svg('circle', { cx, cy, r, fill: 'none', stroke: '#E9E4D8', 'stroke-width': 36 }, f);
  const arc = svg('circle', {
    cx, cy, r, fill: 'none', stroke: C.accent, 'stroke-width': 36,
    'stroke-dasharray': `0 ${C0}`, transform: `rotate(-90 ${cx} ${cy})`,
  }, f);
  stext(f, cx, cy + 8, COPY.s08.ringValue, Object.assign({ 'text-anchor': 'middle', 'font-size': 60, 'font-weight': 900, fill: '#141416' }, SANS));
  stext(f, cx, cy + 46, COPY.s08.ringLabel, Object.assign({ 'text-anchor': 'middle', 'font-size': 17, fill: '#8B8679', 'letter-spacing': 3 }, SANS));
  const ROWS = COPY.s08.rows;
  ROWS.forEach(([v, lab], i) => {
    const y = 176 + i * 92;
    stext(f, 520, y, v, Object.assign({ 'font-size': 58, 'font-weight': 900, fill: i === 0 ? C.accent : '#141416' }, SANS));
    stext(f, 640, y - 8, lab, Object.assign({ 'font-size': 23, fill: '#5A564C' }, SANS));
    svg('line', { x1: 520, y1: y + 24, x2: 920, y2: y + 24, stroke: '#E6E1D6', 'stroke-width': 1 }, f);
  });
  const b5 = add(s, 'div', 'blk');
  add(b5, 'div', 'idx', `<div class="l">${COPY.s08.idx.l}</div><div><div class="n">${COPY.s08.idx.n}</div><div class="u">${COPY.s08.idx.u}</div></div><div class="r"><b>${COPY.s08.idx.rTitle}</b><span>${COPY.s08.idx.rSub}</span></div>`);

  gsap.set(win, { opacity: 0, scale: 0.97 });
  tl.to(win, { opacity: 1, scale: 1, duration: 0.3, ease: 'power3.out' }, 12.8);
  gsap.set(arc, { attr: { 'stroke-dasharray': `0 ${C0}` } });
  tl.to(arc, { attr: { 'stroke-dasharray': `${(C0 * COPY.s08.ringRatio).toFixed(2)} ${C0}` }, duration: 0.6, ease: 'power2.out' }, 13.5);

  drag(s, { blk: b1, rect: [58, 150, 566, 192], t: 13.0, dur: 0.3, cls: 'c-pink', color: '#F0568C', tag: 'title' });
  drag(s, { blk: b2, rect: [66, 340, 560, 160], t: 13.28, dur: 0.26, cls: 'c-green', color: '#37C98B', tag: 'subtitle' });
  drag(s, { blk: b3, rect: [68, 504, 262, 70], t: 13.52, dur: 0.22, cls: 'c-yellow', color: '#E5A93B', tag: 'pill' });
  drag(s, { blk: b4, rect: [824, 164, 1004, 578], t: 13.72, dur: 0.34, cls: 'c-blue', color: '#4C9BE8', tag: 'figure' });
  drag(s, { blk: b5, rect: [98, 824, 1724, 138], t: 14.06, dur: 0.34, cls: 'c-purple', color: '#A882E8', tag: 'index' });
  swarm(s, 12.95, 14.6, 20, COPY.s08.swarmSeed);
}

/* ================================================================ S09 14.900–17.100 — library, cursor reveal */
{
  const s = scene('s09', 14.9, 17.1);
  const rail = add(s, 'div', 'rail');
  for (let i = 0; i < 6; i++) add(rail, 'i', i === 2 ? 'on' : null);
  const b1 = add(s, 'div', 'blk');
  const pic = add(b1, 'div', 'pic');
  const im = add(pic, 'img');
  im.src = img(COPY.s09.img);
  add(pic, 'div', 'gr');
  add(pic, 'div', 'kick', COPY.s09.kick);
  add(pic, 'div', 'cn', COPY.s09.cn);
  add(pic, 'div', 'sub', COPY.s09.sub);
  add(pic, 'div', 'cap', COPY.s09.cap);
  const b2 = add(s, 'div', 'blk');
  const lay = add(b2, 'div', 'lay');
  add(lay, 'div', 'h', COPY.s09.layersTitle);
  const L = COPY.s09.layers.map((t, i) => {
    const l = add(lay, 'div', 'l' + (i === 1 ? ' off' : ''));
    add(l, 'i');
    add(l, 'span', null, t);
    return l;
  });
  const b3 = add(s, 'div', 'blk');
  add(b3, 'div', 'badge', `<div class="n">${COPY.s09.badge.n}<small>${COPY.s09.badge.unit}</small></div><div class="k">${COPY.s09.badge.k}</div><div class="m">${COPY.s09.badge.m}</div>`);

  gsap.set(im, { scale: 1.12 });
  tl.to(im, { scale: 1.0, duration: 2.2, ease: 'power1.out' }, 14.9);
  gsap.set(rail, { opacity: 0 });
  tl.to(rail, { opacity: 1, duration: 0.3 }, 14.9);
  gsap.set(L, { opacity: 0, x: 26 });
  L.forEach((l, i) => tl.to(l, { opacity: 1, x: 0, duration: 0.22, ease: 'power2.out' }, 15.7 + i * 0.08));

  drag(s, { blk: b1, rect: [140, 70, 1360, 940], t: 15.0, dur: 0.46, cls: 'c-red', color: '#E0483E', tag: 'photo' });
  drag(s, { blk: b2, rect: [1520, 76, 320, 250], t: 15.56, dur: 0.28, cls: 'c-green', color: '#37C98B', tag: 'layers' });
  drag(s, { blk: b3, rect: [1520, 366, 320, 290], t: 15.9, dur: 0.28, cls: 'c-yellow', color: '#E5A93B', tag: 'stat' });
  swarm(s, 15.0, 16.7, 14, COPY.s09.swarmSeed);
}

/* ================================================================ S10 17.100–18.500 — zoom out to the wall */
{
  const T0 = 17.1, T1 = 18.5;
  const s = scene('s10', T0, T1);
  const wall = add(s, 'div', 'wall');
  const HERO_SLOTS = COPY.s10.heroSlots;
  const slots = [];
  let rest = 4;
  for (let k = 0; k < 36; k++) {
    const hi = HERO_SLOTS.indexOf(k);
    slots.push(hi >= 0 ? hi : rest++);
  }
  const cells = [];
  for (let k = 0; k < 36; k++) {
    const idx = slots[k];
    const m = MOSAIC[idx];
    const c = add(wall, 'div', 'mc');
    c.style.left = COPY.s10.pad + (k % COPY.s10.cols) * COPY.s10.gapX + 'px';
    c.style.top = COPY.s10.pad + Math.floor(k / COPY.s10.cols) * COPY.s10.gapY + 'px';
    const im = add(c, 'img');
    im.src = img(m[0] + '.jpg');
    add(c, 'div', 'gr');
    add(c, 'div', 't', m[1]);
    add(c, 'div', 's', m[2]);
    cells.push({ c, hero: HERO_SLOTS.includes(k), k, hi: HERO_SLOTS.indexOf(k) });
  }
  const S0 = COPY.s10.startScale;
  const OX = COPY.s10.origin[0], OY = COPY.s10.origin[1];
  gsap.set(wall, { scale: S0, transformOrigin: `${OX}px ${OY}px` });
  tl.to(wall, { scale: 1, duration: 1.05, ease: 'power2.inOut' }, T0);
  cells.forEach(({ c, hero, k, hi }) => {
    if (hero) {
      gsap.set(c, { opacity: 0 });
      tl.to(c, { opacity: 1, duration: 0.16 }, T0 + hi * 0.03);
      return;
    }
    const cx = COPY.s10.pad + (k % COPY.s10.cols) * COPY.s10.gapX + COPY.s10.cellW / 2;
    const cy = COPY.s10.pad + Math.floor(k / COPY.s10.cols) * COPY.s10.gapY + COPY.s10.cellH / 2;
    const d = Math.hypot(cx - OX, cy - OY);
    const t = T0 + 0.16 + (d / 900) * 0.6;
    gsap.set(c, { opacity: 0 });
    tl.to(c, { opacity: 1, duration: 0.3, ease: 'power1.out' }, t);
  });
  tl.to(wall, { scale: 0.985, duration: T1 - T0 - 1.05, ease: 'none' }, T0 + 1.05);
}

/* ================================================================ S11 18.500–21.000 — dot grid, rays */
{
  const s = scene('s11', 18.5, 21.0);
  hud(s, 18.5, { br: COPY.s11.br });
  const sv = svgRoot(s, '0 0 1920 1080');
  const dots = svg('g', { class: 'dots' }, sv);
  const dotList = [];
  for (let i = 0; i <= 12; i++) for (let j = 0; j <= 6; j++) {
    const cx = 96 + i * 144, cy = 108 + j * 144;
    dotList.push({ el: svg('circle', { cx, cy, r: 5 }, dots), d: Math.hypot(cx - 960, cy - 540) });
  }
  FRAMEJOBS.push((t) => {
    if (t < 18.45 || t > 21.05) return;
    for (const o of dotList) {
      const k = 0.5 + 0.5 * Math.sin(t * 3.4 - o.d / 85);
      o.el.setAttribute('r', (2.8 + 4.2 * k).toFixed(2));
      o.el.setAttribute('fill-opacity', (0.5 + 0.5 * k).toFixed(3));
    }
  });
  const rays = svg('g', { class: 'rays' }, sv);
  const L = [520, 380, 460, 340, 520, 380, 460, 340];
  const rl = [], rd = [];
  for (let k = 0; k < 8; k++) {
    const a = ((k * 45 - 90) * Math.PI) / 180;
    const cs = Math.cos(a), sn = Math.sin(a);
    rl.push(svg('line', {
      x1: 960 + cs * 42, y1: 540 + sn * 42, x2: 960 + cs * L[k], y2: 540 + sn * L[k],
      pathLength: 1, 'stroke-dasharray': 1, 'stroke-dashoffset': 1,
    }, rays));
    rd.push(svg('circle', { cx: 960 + cs * L[k], cy: 540 + sn * L[k], r: 7 }, rays));
    rd.push(svg('circle', { cx: 960 + cs * L[k] * 0.55, cy: 540 + sn * L[k] * 0.55, r: 4 }, rays));
  }
  const ctr = svg('circle', { cx: 960, cy: 540, r: 11, class: 'big' }, sv);
  const bigc = svg('circle', { cx: 960, cy: 540, r: 150, class: 'big' }, sv);

  gsap.set(dots, { opacity: 0 });
  tl.to(dots, { opacity: 1, duration: 0.35 }, 18.5);
  gsap.set(ctr, { opacity: 0, scale: 0, svgOrigin: '960 540' });
  tl.to(ctr, { opacity: 1, scale: 1, duration: 0.22, ease: 'power2.out' }, 19.4);
  rl.forEach((ln, k) => tl.to(ln, { attr: { 'stroke-dashoffset': 0 }, duration: 0.55, ease: 'power2.out' }, 19.6 + k * 0.05));
  gsap.set(rd, { opacity: 0 });
  rd.forEach((d, i) => tl.to(d, { opacity: 1, duration: 0.14 }, 19.92 + Math.floor(i / 2) * 0.05 + (i % 2) * 0.12));
  gsap.set(bigc, { opacity: 0, scale: 0, svgOrigin: '960 540' });
  tl.to(bigc, { opacity: 1, scale: 1, duration: 0.3, ease: 'power3.out' }, 20.4);
  tl.to([rays, bigc], { opacity: 0, duration: 0.2, ease: 'power2.in' }, 20.72);
  tl.to(dots, { opacity: 0, duration: 0.24 }, 20.74);
  gsap.set(ctr, { scale: 0.55 });
  tl.to(ctr, { scale: 0.55, duration: 0.24 }, 20.72);
}

/* ================================================================ S12 21.000–22.700 — gate line art */
{
  const s = scene('s12', 21.0, 22.7);
  hud(s, 21.0, { br: COPY.s12.br });
  const sv = svgRoot(s, `0 0 ${GATE_W} ${GATE_H}`);
  const g = svg('g', { fill: 'none', stroke: '#141416', 'stroke-width': 2.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, sv);
  const ps = GATE_PATHS.map((d) => svg('path', { d, pathLength: 1, 'stroke-dasharray': 1, 'stroke-dashoffset': 1 }, g));
  const cap = add(s, 'div', 'cap', COPY.s12.cap);
  const dot = add(s, 'div', 'gdot');
  const disc = add(s, 'div', 'disc');
  tl.to(ps, { attr: { 'stroke-dashoffset': 0 }, duration: 0.92, ease: 'power1.inOut' }, 21.05);
  gsap.set(cap, { opacity: 0 });
  tl.to(cap, { opacity: 1, duration: 0.3 }, 21.5);
  gsap.set(dot, { opacity: 1, scale: 1 });
  tl.to(dot, { scale: 0, opacity: 0, duration: 0.3, ease: 'power2.in' }, 21.30);
  FRAMEJOBS.push((t) => {
    if (t < 20.90 || t > 21.32) return;
    const p = beatPulse(t);
    dot.style.scale = (1 + p * 2.8).toFixed(4);
  });
  gsap.set(disc, { scale: 0 });
  tl.to(disc, { scale: 13, duration: 0.48, ease: 'power2.in' }, 22.22);
}

/* ================================================================ S13 22.700–26.900 — 3D timeline wall */
{
  const T0 = 22.7, T1 = 26.9;
  const s = scene('s13', T0, T1);
  hud(s, T0, { br: COPY.s13.br });
  const p3d = add(s, 'div', 'p3d');
  const rot = add(p3d, 'div', 'rot');
  const track = add(rot, 'div', 'track');
  add(track, 'div', 'ax');
  const STEP = 620, ACTX = 760, SLOPE = 0.02793;
  const yoff = (x) => -(x + 400) * SLOPE;
  const cards = [];
  const ticks = [];
  const mk = (m, x, next) => {
    const c = add(track, 'div', 'tc' + (next ? ' next' : ''));
    c.style.left = x + 'px';
    c.style.top = 250 + yoff(x) + 'px';
    add(c, 'div', 'y', next ? COPY.s13.next.y : m.y);
    add(c, 'div', 't', next ? COPY.s13.next.t : m.t);
    const im = add(c, 'div', 'im');
    const i2 = add(im, 'img');
    i2.src = next ? img(COPY.s13.next.img) : m.img;
    add(c, 'div', 'c', next ? COPY.s13.next.c : m.c);
    return c;
  };
  TIMELINE.forEach((m, i) => {
    const x = ACTX + i * STEP;
    const tk = add(track, 'div', 'tick');
    tk.style.left = x + 'px';
    tk.style.top = 760 + yoff(x) + 'px';
    add(tk, 'i');
    add(tk, 'b', null, m.y);
    ticks.push(tk);
    cards.push({ el: mk(m, x, false), x });
  });
  cards.push({ el: mk(null, ACTX + 8 * STEP, true), x: ACTX + 8 * STEP });

  gsap.set(rot, { transformOrigin: '960px 540px', rotationY: 22, rotationX: 2 });
  const HOLD = 0.3, MOVE = 0.2, SEG = HOLD + MOVE;
  const trackX = (t) => {
    const p = Math.max(0, Math.min(8, (t - T0) / SEG));
    const i = Math.min(7, Math.floor(p));
    const f = p - i;
    const k = Math.max(0, Math.min(1, (f - HOLD / SEG) / (MOVE / SEG)));
    const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    return -(i + e) * STEP;
  };
  gsap.set(track, { x: 0 });
  for (let i = 0; i < 8; i++) {
    tl.to(track, { x: -(i + 1) * STEP, duration: MOVE, ease: 'power2.inOut' }, T0 + i * SEG + HOLD);
  }

  const lead = add(s, 'div', 'lead');
  gsap.set(lead, { opacity: 1 });
  tl.to(lead, { opacity: 0, duration: 0.42, ease: 'power2.out' }, T0);

  FRAMEJOBS.push((t) => {
    if (t < T0 - 0.05 || t > T1 + 0.05) return;
    const cur = trackX(t);
    let best = -1, bd = 1e9;
    cards.forEach((c, i) => {
      const sx = c.x + cur;
      const d = Math.abs(sx - 960);
      const k = Math.max(0, 1 - d / 620);
      c.el.style.transform = `translateZ(${(k * 160).toFixed(1)}px) scale(${(1 + k * 0.05).toFixed(4)})`;
      c.el.style.zIndex = String(Math.round(k * 100));
      c.el.style.opacity = String((0.42 + 0.58 * Math.min(1, k * 1.6)).toFixed(3));
      if (d < bd) { bd = d; best = i; }
    });
    ticks.forEach((tk, i) => tk.classList.toggle('on', i === best));
  });
}

/* ================================================================ S14 26.900–29.100 */
{
  const s = scene('s14', 26.9, 29.1);
  const doc = add(s, 'div', 'doc');
  const tk = add(doc, 'div', 'tk');
  const T = COPY.s14.ticker;
  tk.textContent = T + T + T;
  add(doc, 'div', 'rule');
  const kick = add(doc, 'div', 'kick', COPY.s14.kick);
  const tt = add(doc, 'div', 'tt', COPY.s14.title);
  const r2 = add(doc, 'div', 'rule2');
  const c1 = add(doc, 'div', 'col', `<div class="n">${COPY.s14.col1.n}</div><div class="v">${COPY.s14.col1.v}</div><div class="s">${COPY.s14.col1.s}</div>`);
  c1.style.left = '80px';
  const c2 = add(doc, 'div', 'col', `<div class="n">${COPY.s14.col2.n}</div><div class="v">${COPY.s14.col2.v}</div><div class="s">${COPY.s14.col2.s}</div>`);
  c2.style.left = '960px';

  gsap.set(doc, { opacity: 0, y: 60 });
  tl.to(doc, { opacity: 1, y: 0, duration: 0.34, ease: 'power3.out' }, 26.9);
  gsap.set(tk, { x: 0 });
  FONTJOBS.push(() => {
    const w = tk.getBoundingClientRect().width / 3;
    tl.to(tk, { x: -w, duration: 2.2 }, 26.9);
  });
  gsap.set(kick, { opacity: 0 });
  tl.to(kick, { opacity: 1, duration: 0.2 }, 27.15);
  gsap.set(tt, { opacity: 0, y: 30 });
  tl.to(tt, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }, 27.25);
  gsap.set(r2, { scaleX: 0, transformOrigin: '0 50%' });
  tl.to(r2, { scaleX: 1, duration: 0.4, ease: 'power2.out' }, 27.45);
  gsap.set([c1, c2], { opacity: 0, y: 24 });
  tl.to(c1, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }, 27.6);
  tl.to(c2, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }, 27.78);
}

/* ================================================================ S15 29.100–33.300 — map + stats */
{
  const s = scene('s15', 29.1, 33.3);
  const sv = svgRoot(s, '0 0 1920 1080');
  const grid = svg('g', { stroke: '#0D131B', 'stroke-width': 1 }, sv);
  for (let x = 120; x < 1920; x += 120) svg('line', { x1: x, y1: 0, x2: x, y2: 1080 }, grid);
  for (let y = 120; y < 1080; y += 120) svg('line', { x1: 0, y1: y, x2: 1920, y2: y }, grid);
  const ell = svg('g', { fill: 'none', stroke: '#1A222D', 'stroke-width': 1.2, 'stroke-dasharray': '3 9' }, sv);
  [[300, 170], [520, 290], [760, 400], [1000, 520]].forEach(([rx, ry]) =>
    svg('ellipse', { cx: HUB.x, cy: HUB.y, rx, ry }, ell));
  const RP = [
    `M${ROUTES[0].x} ${ROUTES[0].y} C 470 250, 650 500, ${HUB.x} ${HUB.y}`,
    `M${ROUTES[1].x} ${ROUTES[1].y} C 430 520, 670 560, ${HUB.x} ${HUB.y}`,
    `M${ROUTES[2].x} ${ROUTES[2].y} C 570 830, 730 620, ${HUB.x} ${HUB.y}`,
    `M${HUB.x} ${HUB.y} C 1230 500, 1430 640, ${ROUTES[3].x} ${ROUTES[3].y}`,
  ];
  const routes = RP.map((d, i) => svg('path', {
    d, fill: 'none', stroke: i === 3 ? C.gold : C.accentSoft, 'stroke-width': 2.6,
    'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': 1, 'stroke-dashoffset': 1,
  }, sv));
  svg('circle', { cx: HUB.x, cy: HUB.y, r: 17, fill: 'none', stroke: 'rgba(255,255,255,.28)', 'stroke-width': 1.5 }, sv);
  svg('circle', { cx: HUB.x, cy: HUB.y, r: 7, fill: '#fff' }, sv);
  const sv2 = svgRoot(s, '0 0 1920 1080', 'pulse');
  const pulses = [];
  RP.forEach((d, i) => {
    [11, 4.5].forEach((w, j) => {
      const p = svg('path', {
        d, fill: 'none', stroke: i === 3 ? '#FFF3D6' : '#B2D6FF', 'stroke-width': w,
        'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '0.085 3', 'stroke-dashoffset': 0.085,
        opacity: j === 0 ? 0.28 : 1,
      }, sv2);
      pulses.push({ p, i });
    });
  });
  pulses.forEach(({ p, i }) => {
    for (let k = 0; k < 3; k++) {
      const t0 = 30.05 + i * 0.14 + k * 1.05;
      tl.set(p, { attr: { 'stroke-dashoffset': 0.085 } }, t0);
      tl.to(p, { attr: { 'stroke-dashoffset': -1.0 }, duration: 0.95, ease: 'none' }, t0);
    }
  });
  gsap.set(sv2, { opacity: 0 });
  tl.to(sv2, { opacity: 1, duration: 0.3 }, 30.0);
  tl.to(sv2, { opacity: 0.55, duration: 0.4 }, 31.0);

  const tlx = add(s, 'div', 'tl');
  tlx.style.top = '56px';
  add(tlx, 'div', 'a', COPY.s15.tlA);
  add(tlx, 'div', 'b', COPY.s15.tlB);
  const nds = ROUTES.map((r) => {
    const n = add(s, 'div', 'nd' + (r.side === 'l' ? ' lf' : '') + (r.y < HUB.y ? ' up' : ''));
    n.style.left = r.x + 'px';
    n.style.top = r.y + 'px';
    add(n, 'div', 'd ' + (r.color === 'gold' ? 'g' : 'a'));
    add(n, 'div', 'cn', r.name);
    add(n, 'div', 'sub', r.sub);
    return n;
  });
  const hubL = add(s, 'div', 'nd hub');
  hubL.style.left = HUB.x + 'px';
  hubL.style.top = HUB.y + 'px';
  const hc = add(hubL, 'div', 'cn', COPY.nameCn);
  hc.style.cssText = 'left:-150px;top:-128px;width:300px;text-align:center;font-size:40px';
  const hs = add(hubL, 'div', 'sub', COPY.s15.hubSub);
  hs.style.cssText = 'left:-190px;top:-80px;width:380px;text-align:center';
  add(s, 'div', 'bl', COPY.s15.bl);
  add(s, 'div', 'br', COPY.s15.br);

  const row = add(s, 'div', 'row');
  const XS = COPY.s15.xs;
  const BAR = COPY.s15.bar;
  const KICK = COPY.s15.kick;
  const scs = STATS.map((st, i) => {
    const c = add(row, 'div', 'sc');
    c.style.left = XS[i] + 'px';
    add(c, 'div', 'k', `0${i + 1} / ${KICK[i]}`);
    const v = add(c, 'div', 'v', `${st.v}<small>${st.u}</small>`);
    add(c, 'div', 'n', st.k);
    const bar = add(c, 'div', 'b', `<i style="width:${BAR[i]}"></i>`);
    return { c, v, bar: bar.firstChild };
  });
  const VALS = STATS.map((st) => parseFloat(st.v));
  FRAMEJOBS.push((t) => {
    if (t < 31.1 || t > 33.4) return;
    const p = Math.max(0, Math.min(1, (t - 31.3) / 0.75));
    const e = 1 - Math.pow(1 - p, 3);
    scs.forEach((o, i) => {
      const n = VALS[i] * e;
      o.v.firstChild.nodeValue = Number.isInteger(VALS[i]) ? String(Math.round(n)) : n.toFixed(1);
    });
  });
  const book = add(row, 'div', 'book', `<div class="sp"><span>${COPY.s15.book.cn}</span></div><div class="ft">${COPY.s15.book.ft}</div>`);
  const nums = add(s, 'div', 'nums');
  const NLAB = COPY.s15.nlab;
  const nl = NLAB.map((t, i) => {
    const d = add(nums, 'div', null, t);
    d.style.left = XS[i] + 'px';
    return d;
  });

  gsap.set(sv, { opacity: 0 });
  tl.to(sv, { opacity: 1, duration: 0.5 }, 29.1);
  routes.forEach((p, i) => tl.to(p, { attr: { 'stroke-dashoffset': 0 }, duration: 0.9, ease: 'power2.inOut' }, 29.35 + i * 0.16));
  gsap.set(tlx, { opacity: 0, y: -16 });
  tl.to(tlx, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }, 29.3);
  nds.forEach((n, i) => {
    gsap.set(n, { opacity: 0, scale: 0.6, transformOrigin: '0 0' });
    tl.to(n, { opacity: 1, scale: 1, duration: 0.26, ease: 'power2.out' }, 30.0 + i * 0.18);
  });
  gsap.set(hubL, { opacity: 0, scale: 0.7, transformOrigin: '0 0' });
  tl.to(hubL, { opacity: 1, scale: 1, duration: 0.3, ease: 'power2.out' }, 30.15);
  tl.to([nds, hubL, tlx], { opacity: 0, duration: 0.3 }, 31.0);
  tl.to(sv, { opacity: 0.36, duration: 0.4 }, 31.0);
  scs.forEach((o, i) => {
    gsap.set(o.c, { opacity: 0, y: 44 });
    tl.to(o.c, { opacity: 1, y: 0, duration: 0.34, ease: 'power3.out' }, 31.2 + i * 0.07);
    gsap.set(o.bar, { width: 0 });
    tl.to(o.bar, { width: BAR[i], duration: 0.7, ease: 'power2.out' }, 31.42 + i * 0.07);
  });
  gsap.set(book, { opacity: 0, y: -60, rotation: -5 });
  tl.to(book, { opacity: 1, y: 0, rotation: 0, duration: 0.42, ease: 'power3.out' }, 31.32);
  nl.forEach((d, i) => {
    gsap.set(d, { opacity: 0 });
    tl.to(d, { opacity: 1, duration: 0.26 }, 31.85 + i * 0.06);
  });
  tl.to([row, nums], { opacity: 0, duration: 0.16 }, 33.14);
}

/* ================================================================ S16 33.300–34.350 — fly through XYU */
{
  const T0 = 33.3, T1 = 34.35;
  const s = scene('s16', T0, T1, 0);
  const fly = add(s, 'div', 'fly');
  fly.style.perspectiveOrigin = `${COPY.s16.flyOrigin[0]}px ${COPY.s16.flyOrigin[1]}px`;
  const far = add(fly, 'div', 'far');
  const fim = add(far, 'img');
  const fAerial = seqUrl(COPY.s16.seq, T0);
  FRAMEJOBS.push((t) => { if (t >= T0 - 0.05 && t <= T1 + 0.05) setSrc(fim, fAerial(t)); });

  const nearWrap = add(fly, 'div', 'near');
  const near = svgRoot(nearWrap, '0 0 1920 1080');
  const defs = svg('defs', null, near);
  const mask = svg('mask', { id: 'xyu-holes', maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 1920, height: 1080 }, defs);
  svg('rect', { x: -4000, y: -4000, width: 9920, height: 9080, fill: '#fff' }, mask);
  const hole = svg('text', {
    x: COPY.s16.textX, y: COPY.s16.textY, 'text-anchor': 'middle', 'font-family': 'Noto Sans SC', 'font-weight': 900,
    'font-size': COPY.s16.fontSize, fill: '#000',
  }, mask);
  hole.textContent = COPY.abbr;
  svg('rect', { x: -4000, y: -4000, width: 9920, height: 9080, fill: '#060E1B', mask: 'url(#xyu-holes)' }, near);
  const outline = svg('text', {
    x: COPY.s16.textX, y: COPY.s16.textY, 'text-anchor': 'middle', 'font-family': 'Noto Sans SC', 'font-weight': 900,
    'font-size': COPY.s16.fontSize, fill: 'none', stroke: '#649EF0', 'stroke-width': 3,
  }, near);
  outline.textContent = COPY.abbr;
  const B = COPY.s16.bar;
  const bar = svg('rect', {
    x: B.x, y: B.y, width: B.w, height: B.h, rx: B.r, fill: '#649EF0',
    transform: `translate(${B.tx} ${B.ty}) rotate(${B.rot})`,
  }, near);

  const ft = add(s, 'div', 'ft', COPY.s16.ft);
  const fveil = add(s, 'div', 'fveil');
  gsap.set(fveil, { opacity: 0 });
  tl.to(fveil, { opacity: 1, duration: 0.26, ease: 'none' }, T1 - 0.26);

  gsap.set(nearWrap, { z: 0, transformOrigin: '960px 540px' });
  gsap.set(far, { z: -900, scale: 1.75, transformOrigin: '960px 540px' });
  tl.to(nearWrap, { z: 70, duration: 0.62, ease: 'none' }, T0);
  tl.to(far, { z: -860, duration: 0.62, ease: 'none' }, T0);
  tl.to(nearWrap, { z: 1150, duration: 0.26, ease: 'power2.in' }, T0 + 0.62);
  tl.to(nearWrap, { opacity: 0, duration: 0.07, ease: 'none' }, T0 + 0.82);
  tl.to(far, { z: -709, duration: 0.26, ease: 'power2.in' }, T0 + 0.62);
  gsap.set(nearWrap, { opacity: 0 });
  tl.to(nearWrap, { opacity: 1, duration: 0.12 }, T0);
  gsap.set(ft, { opacity: 0 });
  tl.to(ft, { opacity: 1, duration: 0.16 }, T0 + 0.08);
  tl.to(ft, { opacity: 0, duration: 0.12 }, T0 + 0.58);
  gsap.set(fly, { opacity: 0 });
  tl.to(fly, { opacity: 1, duration: 0.1 }, T0);
}

/* ================================================================ S18 34.350–36.767 — motto */
{
  const s = scene('s18', 34.35, 36.767, 0);
  const bgs = [];
  const fAerial = seqUrl(COPY.s16.seq, 33.3);
  const first = add(s, 'div', 'bg');
  const fim = add(first, 'img');
  FRAMEJOBS.push((t) => { if (t >= 34.3 && t <= 34.9) setSrc(fim, fAerial(t)); });
  bgs.push(first);
  MOTTO.slice(1).forEach((m) => {
    const d = add(s, 'div', 'bg');
    const im = add(d, 'img');
    im.src = m.bgs[0];
    bgs.push(d);
  });
  add(s, 'div', 'veil');
  const wds = MOTTO.map((m) => {
    const d = add(s, 'div', 'wd');
    d.style.marginTop = '-196px';
    const im = add(d, 'img');
    im.src = img(m.img);
    return d;
  });
  add(s, 'div', 'sub', COPY.s18.sub);

  const WT = COPY.s18.WT;
  bgs.forEach((d, i) => {
    gsap.set(d, { scale: 1.07 });
    if (i === 0) {
      gsap.set(d, { opacity: 1 });
    } else {
      gsap.set(d, { opacity: 0 });
      tl.to(d, { opacity: 1, duration: 0.44, ease: 'none' }, WT[i] - 0.22);
    }
    tl.to(d, { scale: 1.0, duration: WT[i + 1] - WT[i] + 0.3, ease: 'none' }, WT[i]);
  });
  wds.forEach((d, i) => {
    gsap.set(d, { opacity: 0, scale: 1.0 });
    tl.to(d, { opacity: 1, duration: 0.24, ease: 'none' }, WT[i] + (i === 0 ? 0 : 0.06));
    tl.to(d, { opacity: 0, duration: 0.24, ease: 'none' }, WT[i + 1] - 0.24);
  });
}

/* ================================================================ S19 36.767–38.833 — logo */
{
  const s = scene('s19', 36.767, DUR);
  const bg = add(s, 'div', 'bg');
  const im = add(bg, 'img');
  im.src = img(COPY.s19.bg);
  add(s, 'div', 'veil');
  const lk = add(s, 'div', 'lk');
  const e = add(lk, 'img', 'e');
  e.src = img(COPY.s19.emblem || 'emblem_color.png');
  const w = add(lk, 'img', 'w');
  w.src = img(COPY.s19.wordmark);
  const tg = add(s, 'div', 'tag', COPY.s19.tag);
  gsap.set(im, { scale: 1.12 });
  tl.to(im, { scale: 1.0, duration: DUR - 36.767 }, 36.767);
  gsap.set(lk, { opacity: 0, y: 28 });
  tl.to(lk, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 37.15);
  gsap.set(tg, { opacity: 0 });
  tl.to(tg, { opacity: 1, duration: 0.5 }, 37.5);
}

/* ------------------------------------------------------------------ beat sync */
function beatPulse(t) {
  let p = 0;
  for (const b of BEATS) {
    const d = Math.abs(t - b.t);
    if (d < 0.105) p = Math.max(p, b.a * Math.exp(-d / 0.038));
  }
  return p;
}

// The supplied soundtrack has a 113.991 ms AAC presentation offset. BEATS already
// includes that compensation. A separate CSS scale keeps the pulse deterministic
// without fighting GSAP's transform timeline on the scene roots.
FRAMEJOBS.push((t) => {
  const p = beatPulse(t);
  for (const s of SCENES) {
    const active = t >= s._t0 - 0.12 && t <= s._t1 + 0.12;
    s.style.scale = active ? (1 + p * 0.055).toFixed(5) : '1';
  }
});

/* ------------------------------------------------------------------ driver */
async function loadFonts() {
  const txt = document.body.textContent + COPY.abbr + ' 0123456789%·—';
  const fams = [
    '400 16px "Noto Serif SC"', '600 16px "Noto Serif SC"', '900 16px "Noto Serif SC"',
    '400 16px "Noto Sans SC"', '500 16px "Noto Sans SC"', '700 16px "Noto Sans SC"', '900 16px "Noto Sans SC"',
    '400 16px "JetBrains Mono"', '500 16px "JetBrains Mono"', '700 16px "JetBrains Mono"',
  ];
  await Promise.all(fams.map((f) => document.fonts.load(f, txt).catch(() => {})));
  await document.fonts.ready;
  for (const j of FONTJOBS) j();
}

window.__film = { FPS, FRAMES, DUR };
window.__seek = async (t) => {
  const jobs = [];
  for (const f of FRAMEJOBS) {
    const r = f(t);
    if (r && typeof r.then === 'function') jobs.push(r);
  }
  tl.seek(Math.min(Math.max(t, 0), DUR) + 1e-4);
  await settleImgs();
  if (jobs.length) await Promise.all(jobs);
  await new Promise((r) => requestAnimationFrame(r));
  return t;
};
window.__ready = loadFonts().then(() => true);
