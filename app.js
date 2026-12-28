(() => {
const $ = id => document.getElementById(id), audio = $('audio'), root = document.documentElement;
const TRACKS = [
  { id: 'mypc', name: 'MYPC', bpm: 140, about: "Un beat à 140 BPM, fait sur FL Studio. Allume le PC pour l'écouter.", c: ['#ffb52e', '#ff3f7f', '#c47a00', '#161d5c'] },
  { id: 'sigma', name: 'sigma.exe', bpm: 164, about: "Un beat à 164 BPM, fait sur FL Studio. Allume le PC pour l'écouter.", c: ['#4fdcff', '#c04bff', '#1490b5', '#2a1257'] },
  { id: 'demo1', name: 'Démo 1', bpm: 180, about: 'Première démo du kit HARDTEKK, à 180 BPM. Le kit est à télécharger plus bas.', c: ['#c6ff00', '#ff5a1f', '#7fa600', '#0e3550'] },
  { id: 'demo2', name: 'Démo 2', bpm: 180, about: 'Deuxième démo du kit HARDTEKK, à 180 BPM. Le kit est à télécharger plus bas.', c: ['#c6ff00', '#ff5a1f', '#7fa600', '#0e3550'] },
];
const FPS = 30, WIDE = 29;
let T, B, raw, C1, C2, bars;
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const LOW = 28, COLS = 28, ROWS = 7;
const PCB = '#1f2fa8', COPPER = '#ffb52e', OFF = '#2b3478';

// ---------- the PC ----------
const blades = (r, n) => { let d = '';
  for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, p = (R, t) => `${(R * Math.cos(a + t)).toFixed(1)} ${(R * Math.sin(a + t)).toFixed(1)}`;
    d += `M${p(r * .2, 0)}Q${p(r * .6, -.1)} ${p(r * .9, .28)}L${p(r * .9, .78)}Q${p(r * .6, .45)} ${p(r * .2, .6)}Z`; }
  return d; };
const fan = (x, y, r, ring) => `<g transform="translate(${x} ${y})">${ring ? `<rect x="${-r - 6}" y="${-r - 6}" width="${2 * r + 12}" height="${2 * r + 12}" rx="9" fill="#0b1040"/>` : ''}
  <circle class="ring" r="${r}" fill="#111850" stroke="${OFF}" stroke-width="${ring ? 6 : 4}"/><g class="blades"><path d="${blades(r - 4, 7)}" fill="#6d7dd6"/></g><circle r="${r * .24}" fill="#0b1040"/></g>`;
let ram = '', dots = '', traces = '';
for (let s = 0; s < 4; s++) { ram += `<rect x="${290 + s * 21}" y="78" width="14" height="172" rx="2" fill="#0b1040"/>`;
  for (let k = 0; k < 10; k++) ram += `<rect class="ram" x="${292.5 + s * 21}" y="${232 - k * 16.6}" width="9" height="13" fill="${OFF}"/>`; }
for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) dots += `<rect class="dot" x="${64 + c * 15.6}" y="${562 - r * 14}" width="10.6" height="9.5" rx="1.5" fill="${OFF}"/>`;
for (const [i, y] of [262, 270, 278].entries()) traces += `<path d="M76 ${y}H${206 + i * 10}l${28 - i * 4} ${-(28 - i * 4)}h${26}"/>`;
for (let i = 0; i < 5; i++) traces += `<path d="M${100 + i * 9} 396v${16 + i * 4}H${210 + i * 26}v${-(16 + i * 4)}"/>`;
$('pc').innerHTML = `
  <rect x="70" y="612" width="70" height="20" rx="4" fill="#10174f"/><rect x="420" y="612" width="70" height="20" rx="4" fill="#10174f"/>
  <rect x="16" y="14" width="528" height="604" rx="16" fill="#f4f6fd"/><rect x="16" y="596" width="528" height="22" rx="11" fill="#cdd5f2"/>
  <rect x="40" y="38" width="480" height="552" rx="6" fill="#0f1650"/>
  <rect id="glow" x="40" y="38" width="480" height="552" rx="6" opacity="0"/>
  <rect x="56" y="54" width="326" height="382" rx="4" fill="${PCB}"/>
  <g fill="none" stroke="${COPPER}" stroke-width="2" opacity=".75">${traces}</g>
  <g fill="${COPPER}"><circle cx="66" cy="64" r="4"/><circle cx="372" cy="64" r="4"/><circle cx="66" cy="426" r="4"/><circle cx="372" cy="426" r="4"/></g>
  <g fill="#0b1040"><rect x="62" y="96" width="24" height="130" rx="3"/><rect x="108" y="60" width="140" height="18" rx="3"/><rect x="276" y="404" width="74" height="22" rx="3"/></g>
  <path d="M228 128C262 92 268 66 300 50M236 150C276 116 284 74 322 50" fill="none" stroke="#0b1040" stroke-width="12"/>
  <circle cx="180" cy="162" r="72" fill="#0b1040"/><circle cx="180" cy="162" r="61" fill="none" stroke="${OFF}" stroke-width="7"/>
  <circle id="prog" cx="180" cy="162" r="61" fill="none" stroke="${COPPER}" stroke-width="7" pathLength="100" stroke-dasharray="0 100" transform="rotate(-90 180 162)"/>
  <text id="bar" x="180" y="174" text-anchor="middle" font-family="Tektur,sans-serif" font-weight="800" font-size="46" fill="${OFF}">0</text>
  <text id="sub" x="180" y="196" text-anchor="middle" font-family="Tektur,sans-serif" font-weight="500" font-size="15" fill="${OFF}">mesure</text>
  ${ram}
  <path d="M396 372C420 372 404 430 424 446" fill="none" stroke="${COPPER}" stroke-width="9"/>
  <rect x="50" y="288" width="352" height="104" rx="8" fill="#f4f6fd"/><rect x="50" y="380" width="352" height="12" rx="5" fill="#cdd5f2"/>
  ${fan(108, 335, 39)}${fan(226, 335, 39)}${fan(344, 335, 39)}
  ${fan(458, 108, 44, 1)}${fan(458, 224, 44, 1)}${fan(458, 340, 44, 1)}
  <rect x="40" y="446" width="480" height="144" rx="6" fill="#0b1040"/>${dots}
  <path d="M60 38h120L84 590H40V300z" fill="#fff" opacity=".045" pointer-events="none"/>`;
const all = s => [...$('pc').querySelectorAll(s)];
const el = { ram: all('.ram'), dots: all('.dot'), blades: all('.blades'), rings: all('.ring'), glow: $('glow'), prog: $('prog'), bar: $('bar'), sub: $('sub') };
const last = new Map(), paint = (n, a, v) => { const k = last.get(n) || {}; if (k[a] !== v) { k[a] = v; last.set(n, k); n.setAttribute(a, v); } };

// ---------- timeline ----------
const cv = $('wave'), g = cv.getContext('2d'); let W = 0, H = 0;
function size() { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); draw(); }
function draw() {
  const css = getComputedStyle(root), soft = css.getPropertyValue('--soft'), ink = css.getPropertyValue('--ink');
  const p = audio.currentTime / B.dur, n = W < 520 ? 64 : 128, step = W / n, per = bars; g.clearRect(0, 0, W, H);
  for (let i = 0; i < n; i++) { const v = n === 128 ? B.wave[i] : Math.max(B.wave[2 * i], B.wave[2 * i + 1]), h = Math.max(3, v * (H - 14));
    g.fillStyle = (i + .5) / n <= p ? C1 : soft; g.fillRect(i * step + 1, H - 8 - h, step - 2, h);
  }
  g.fillStyle = ink; for (let b = 0; b < per; b++) g.fillRect(b / per * W + 1, H - 4, b % 4 ? 3 : 14, 3);
  g.fillStyle = ink; g.fillRect(Math.min(W - 3, p * W), 0, 3, H - 6);
}

// ---------- follow the beat ----------
let angle = 0, prev = 0, lit = new Float32Array(29);
function frame(now) {
  const dt = Math.min(.05, (now - prev) / 1000 || 0); prev = now;
  const on = !audio.paused, t = audio.currentTime, f = Math.min(B.n - 1, Math.floor(t * FPS)) * WIDE;
  let sum = 0;
  for (let i = 0; i < 29; i++) { const v = on ? raw[f + i] / 255 : 0; lit[i] = v > lit[i] ? v : lit[i] + (v - lit[i]) * Math.min(1, dt * 9); sum += lit[i]; }
  const low = lit[LOW], alive = on || sum > .05;
  el.dots.forEach((d, i) => { const c = i / ROWS | 0, r = i % ROWS; paint(d, 'fill', lit[c] * ROWS > r + .3 ? (r > 4 ? C2 : C1) : OFF); });
  el.ram.forEach((d, i) => { const s = i / 10 | 0, k = i % 10; let v = 0; for (let b = s * 7; b < s * 7 + 7; b++) v += lit[b] / 7; paint(d, 'fill', v * 12 > k + .5 ? (k > 6 ? C2 : C1) : OFF); });
  el.rings.forEach((r, i) => paint(r, 'stroke', !on ? OFF : low > .55 - (i % 3) * .14 ? C2 : C1));
  if (!calm.matches && alive) { angle += dt * (on ? 160 + low * 900 : 60);
    el.blades.forEach((b, i) => b.setAttribute('transform', `rotate(${(angle * (i > 2 ? .8 : 1) + i * 17).toFixed(1)})`));
    $('tower').style.transform = `translateY(${(-low * 7).toFixed(1)}px)`; }
  paint(el.glow, 'opacity', (low * .4).toFixed(2));
  const bar = Math.floor(t / B.dur * bars) + 1;
  if (el.bar.textContent !== String(on || t ? bar : 0)) el.bar.textContent = on || t ? bar : 0;
  paint(el.bar, 'fill', on ? '#f4f6fd' : '#6d7dd6'); paint(el.sub, 'fill', on ? '#b7c3ee' : '#6d7dd6');
  paint(el.prog, 'stroke-dasharray', `${(t / B.dur * 100).toFixed(1)} 100`);
  const sec = Math.floor(t), txt = `${mmss(sec)} / ${mmss(B.dur)}`;
  if ($('time').textContent !== txt) { $('time').textContent = txt; $('seek').setAttribute('aria-valuenow', sec); $('seek').setAttribute('aria-valuetext', `${sec} secondes`); }
  draw();
  running = alive; if (alive) requestAnimationFrame(frame);
}
let running = false;
const wake = () => { if (!running) { running = true; prev = performance.now(); requestAnimationFrame(frame); } };

// ---------- controls ----------
function toggle() { if (audio.paused) audio.play().then(() => $('error').hidden = true, () => $('error').hidden = false); else audio.pause(); }
function sync() { const on = !audio.paused; root.classList.toggle('on', on); $('power').lastElementChild.textContent = on ? 'Éteindre' : 'Allumer'; wake(); }
const go = t => { audio.currentTime = Math.max(0, Math.min(B.dur - .05, t)); wake(); };
for (const e of ['play', 'pause', 'ended']) audio.addEventListener(e, sync);
audio.addEventListener('seeked', wake);
$('power').onclick = toggle; $('tower').onclick = toggle;
$('loop').onchange = e => audio.loop = e.target.checked;
$('vol').oninput = e => audio.volume = +e.target.value; audio.volume = .9;
const seek = $('seek'), at = e => { const r = seek.getBoundingClientRect(); go((e.clientX - r.left) / r.width * B.dur); };
seek.onpointerdown = e => { seek.setPointerCapture(e.pointerId); at(e); };
seek.onpointermove = e => { if (seek.hasPointerCapture(e.pointerId)) at(e); };
seek.onkeydown = e => { const s = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (s) { e.preventDefault(); go(audio.currentTime + s * B.dur / bars); } if (e.key === 'Home') { e.preventDefault(); go(0); } };
addEventListener('keydown', e => { if (e.code === 'Space' && !/BUTTON|INPUT/.test(e.target.tagName)) { e.preventDefault(); toggle(); } });

// ---------- tracks ----------
function fit() { const h = $('title'), sp = h.firstElementChild; sp.style.fontSize = ''; const w = sp.getBoundingClientRect().width, max = h.clientWidth; if (w > max) sp.style.fontSize = parseFloat(getComputedStyle(sp).fontSize) * max / w * .98 + 'px'; }
function load(i) {
  T = TRACKS[i]; B = window.BEATS[T.id]; raw = Uint8Array.from(atob(B.d), c => c.charCodeAt(0)); [C1, C2] = T.c; bars = B.dur * T.bpm / 240;
  ['--c1', '--c2', '--c1d', '--dark'].forEach((v, k) => root.style.setProperty(v, T.c[k]));
  audio.src = `beats/${T.id}.mp3`; $('title').firstElementChild.textContent = T.name; $('about').textContent = T.about;
  el.glow.setAttribute('fill', C2); el.prog.setAttribute('stroke', C1);
  $('seek').setAttribute('aria-valuemax', Math.floor(B.dur));
  [...$('tracks').children].forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  if ('mediaSession' in navigator && window.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({ title: T.name });
  fit();
}
TRACKS.forEach((t, i) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `${t.name} <small>${t.bpm} BPM</small>`;
  b.onclick = () => { if (T !== t) load(i); if (audio.paused) toggle(); }; $('tracks').append(b); });

// ---------- kit pads ----------
const PADS = [['01', 'Kicks', 59], ['02', 'Kicks accordés', 36], ['03', 'Basses', 30], ['04', 'Snares et claps', 40], ['05', 'Hats et cymbales', 42], ['06', 'Synths', 60], ['07', 'Percus', 42], ['08', 'FX', 55], ['09', 'Voix robot', 24], ['10', 'Boucles', 54], ['12', 'Ambiances', 8]];
let playing = null;
for (const [id, name, n] of PADS) { const b = document.createElement('button'); let k = 0; b.type = 'button'; b.innerHTML = `<span>${name}</span><small>${n} sons</small>`;
  b.onclick = () => { if (playing) { playing.a.pause(); playing.b.classList.remove('hit'); }
    const a = new Audio(`sons/${id}-${k++ % 4}.mp3`), me = playing = { a, b }; b.classList.add('hit');
    const done = () => { if (playing === me) { b.classList.remove('hit'); playing = null; } }; a.onended = a.onerror = done; a.play().catch(done); };
  $('pads').append(b); }

// ---------- kit download: GitHub refuses files over 100 MB, so the zip is stored in 3 parts and joined here ----------
const PARTS = [0, 1, 2].map(i => `kit/HARDTEKK_KIT.zip.${i}`), SIZE = 141698757;
$('get').onclick = async () => {
  const btn = $('get'), box = $('bar-dl'), fill = box.firstElementChild, msg = $('dl-msg'); btn.disabled = true; box.hidden = false; msg.textContent = 'Téléchargement en cours. Garde la page ouverte.';
  try {
    const chunks = []; let got = 0;
    for (const u of PARTS) { const r = await fetch(u); if (!r.ok) throw r.status; const rd = r.body.getReader();
      for (;;) { const { done, value } = await rd.read(); if (done) break; chunks.push(value); got += value.length; fill.style.width = got / SIZE * 100 + '%'; btn.firstElementChild.textContent = `${Math.round(got / 1e6)} Mo sur ${Math.round(SIZE / 1e6)}`; } }
    if (got !== SIZE) throw 'size';
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(chunks, { type: 'application/zip' })); a.download = 'HARDTEKK_KIT.zip'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    msg.textContent = 'Le kit est dans tes téléchargements : HARDTEKK_KIT.zip';
  } catch (e) { msg.textContent = 'Le téléchargement a été coupé. Vérifie ta connexion et réessaie.'; }
  btn.disabled = false; box.hidden = true; fill.style.width = 0; btn.firstElementChild.textContent = 'Télécharger le kit (142 Mo)';
};
load(0);
addEventListener('resize', () => { size(); fit(); }); size(); wake();
document.fonts && document.fonts.ready.then(() => { fit(); draw(); });
})();
