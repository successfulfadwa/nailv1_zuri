// Lit by Zuri. One state drives the hand, the lights, the price and the form.
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const root = document.documentElement;
const SETS = [
  { n: 'Soft Launch', s: 'Long square', c: '#ff5fae', len: 2, add: ['french'] },
  { n: 'Cherry Cola', s: 'Medium almond', c: '#ff4757', len: 1, add: [] },
  { n: 'Liquid Mirror', s: 'Long stiletto', c: '#7cc9ff', len: 2, add: ['chrome'] },
  { n: 'Aura Check', s: 'XL coffin', c: '#b678ff', len: 3, add: ['air'] },
  { n: 'Crown Jewels', s: 'XXL coffin', c: '#ffbd4a', len: 4, add: [], charm: 10 },
  { n: 'Wild Side', s: 'Medium square', c: '#ff8a3c', len: 1, add: [], paint: 8 },
  { n: 'Green Light', s: 'XL coffin', c: '#8dff45', len: 3, add: ['air'], charm: 3 },
  { n: 'Pool Day', s: 'Long duck', c: '#35dcd6', len: 2, add: ['air', 'duck'] }
];
const LEN = [['Short', 65, 75, .45], ['Medium', 75, 90, .57], ['Long', 85, 105, .72], ['XL', 100, 120, .84], ['XXL', 120, 140, 1]];
const ADD = { french: ['French tips', 10, 15], chrome: ['Chrome', 20, 15], air: ['Airbrush or aura', 25, 25], duck: ['Duck shape', 10, 10], soak: ['Take off old set', 15, 25] };
const STEP = { charm: ['Charms and crystals', 4, 3], paint: ['Hand-painted art', 6, 6] };
const BOX = [[10.0962, 34.9359, 16.9471, 14.3029], [31.0096, 13.5817, 9.375, 14.1827], [46.5745, 9.5753, 9.4952, 14.5433], [60.3365, 14.0224, 9.7957, 14.5433], [72.9567, 25.7212, 12.3197, 13.2612]];
const FINGERS = ['Thumb', 'Index', 'Middle', 'Ring', 'Pinky'];
const wait = ms => new Promise(r => setTimeout(r, ms));
let calm = matchMedia('(prefers-reduced-motion:reduce)').matches, picked = false, on = [0, 0, 0, 0, 0], look = 0, spinning = false;
const st = { len: 2, add: new Set(['french']), charm: 0, paint: 0 };

/* ---------- build the repeated parts ---------- */
$$('.led p').forEach(p => { const t = '  AIRBRUSH  *  CHROME  *  DUCK NAILS  *  CHARM SETS  *  FREESTYLE  *  SHORT TO XXL  *  DALLAS  *'; p.textContent = t.repeat(4); });
const price = o => LEN[o.len][1] + o.add.reduce((a, k) => a + ADD[k][1], 0) + (o.charm || 0) * 4 + (o.paint || 0) * 6;
$('#sw').innerHTML = SETS.map((s, k) => `<button data-k="${k}" aria-pressed="false" aria-label="${s.n} light"><img src="img/n${k}.webp" alt="" width="26" height="60"></button>`).join('');
$('#grid').innerHTML = SETS.map((s, k) => `<button class="set" data-k="${k}" style="--c:${s.c}" aria-pressed="false"><u>On the hand</u><img src="img/c${k}.webp" width="470" height="540" alt="" loading="lazy"><div><b>${s.n}</b><span>${s.s}<em>$${price(s)}</em></span></div></button>`).join('');
const GAL = [[3, 3, 'Aura Check, patio day', 'Hand with violet aura nails holding an iced matcha'], [2, 2, 'Liquid Mirror, night out', 'Hand with silver chrome stiletto nails holding a champagne glass'], [4, 4, 'Crown Jewels, fur season', 'Two hands with pearl and gold charm nails on a cream coat'], [1, 1, 'Cherry Cola, red lights', 'Hand with cherry red nails on a steering wheel at night'], [7, 7, 'Pool Day, of course', 'Hand with turquoise hibiscus nails by a pool'], [5, 5, 'Wild Side, leather weather', 'Hand with leopard and gold nails on a brown leather jacket'], [6, 6, 'Green Light, on stage', 'Hand with black and green flame nails holding a microphone']];
$('#gal').innerHTML = GAL.map(([k, g, t, a]) => `<button data-k="${k}"><img src="img/g${g}.webp" width="720" height="960" loading="lazy" alt="${a}"><span>${t}</span></button>`).join('');
$('#lens').innerHTML = LEN.map((l, i) => `<label style="--h:${l[3]}"><input type="radio" name="len" id="len${i}" value="${i}"><img src="img/l${i}.webp" alt=""><b>${l[0]}</b><span>$${l[1]}</span></label>`).join('');
$('#adds').innerHTML = Object.entries(ADD).map(([k, a]) => `<label><input type="checkbox" id="add-${k}" value="${k}">${a[0]}<em>+$${a[1]}</em></label>`).join('') +
  Object.entries(STEP).map(([k, a]) => `<div class="st" role="group" aria-label="${a[0]}"><span>${a[0]}<small>$${a[1]} a nail</small></span><div><button type="button" data-st="${k}" data-d="-1" aria-label="Fewer nails">−</button><output id="q-${k}">0</output><button type="button" data-st="${k}" data-d="1" aria-label="More nails">+</button></div></div>`).join('');
$('#rl').innerHTML = [['Deposit', '$25 holds your spot and comes off your total.'], ['Moving your day', 'Tell me 24 hours before and your deposit moves with you, once.'], ['Running late', 'Dallas traffic is real. You have 10 minutes, then it is $15. After 20 we rebook.'], ['Paying', 'Card, Apple Pay, Cash App or cash. You see the total before we start.'], ['Coming solo', 'The studio is small, so it is just you. A parent is welcome with a teen.'], ['Bare nails', 'Come with clean nails, or add a take-off when you book.']].map((r, i) => `<li><img src="img/v${i}.webp" alt="" loading="lazy"><h3>${r[0]}</h3><p>${r[1]}</p></li>`).join('');
$('#fq').innerHTML = [['Can I bring a picture?', 'Yes, please. Add it to the booking form and I check the price for you before the day.'], ['How long will my set take?', 'Most sets take between 1 hour 15 minutes and 3 hours. The price builder shows the time for yours.'], ['Do you work over another tech\'s set?', 'I start fresh so your set lasts. Add a take-off for $15 when you book.'], ['Not sure about length?', 'Start with medium. We can file down in the chair, and I tell you what fits your day-to-day.'], ['When do I get the address?', 'You know the area now, Oak Cliff. The exact address comes by text after you book.'], ['What if a nail breaks?', 'If one lifts or breaks in the first 5 days, I fix it free. After that it is $5 a nail.']].map((q, i) => `<details${i ? '' : ' open'}><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('');

/* ---------- the hand ---------- */
const tipSrc = (k, i) => `img/t${k}${i}.webp`;
const hands = $$('.hand').map(h => {
  h.innerHTML = '<img src="img/hand.webp" alt="">' + BOX.map((b, i) => `<div class="tip" style="left:${b[0]}%;top:${b[1]}%;width:${b[2]}%;height:${b[3]}%"><img src="${tipSrc(0, i)}" alt=""><i></i></div>`).join('') + '<div class="lt"></div>';
  return [...h.querySelectorAll('.tip')];
});
async function paint(i, k) {
  if (on[i] === k) return; on[i] = k;
  const pre = new Image(); pre.src = tipSrc(k, i); try { await pre.decode(); } catch {}
  if (on[i] !== k) return;
  for (const tips of hands) {
    const t = tips[i], old = [...t.querySelectorAll('img')], n = new Image(); n.alt = ''; n.src = tipSrc(k, i); n.className = 'in';
    t.insertBefore(n, t.lastElementChild); n.offsetWidth; n.className = '';
    old.forEach(o => { o.classList.add('bye'); setTimeout(() => o.remove(), 620); });
    if (!calm) { t.classList.remove('zap'); t.offsetWidth; t.classList.add('zap'); }
  }
}
const light = k => root.style.setProperty('--light', SETS[k].c);
const names = () => on.every(k => k === on[0]) ? SETS[on[0]].n : 'Freestyle mix';
async function wear(k, user) {
  look = k; light(k);
  if (user) { picked = true; preset(SETS[k]); tone(k); $('#live').textContent = SETS[k].n + ' is on the hand'; }
  $$('#grid .set,#sw button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.k === k));
  for (let i = 0; i < 5; i++) { paint(i, k); if (!calm) await wait(70); if (look !== k) return; }
  label();
}
function label() {
  const mix = names(); $('#pl').textContent = mix; $('#pp').textContent = '$' + total()[0] + ', about ' + time(total()[1]);
  $('#pn').textContent = mix; $('#pd').textContent = describe(); $('#pk').innerHTML = on.map(k => `<img src="img/n${k}.webp" alt="">`).join('');
}
document.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b && !spinning) wear(+b.dataset.k, true); });

/* ---------- price builder ---------- */
const total = () => { let p = LEN[st.len][1], m = LEN[st.len][2]; st.add.forEach(k => { p += ADD[k][1]; m += ADD[k][2]; }); for (const k in STEP) { p += st[k] * STEP[k][1]; m += st[k] * STEP[k][2]; } return [p, m]; };
const time = m => { const h = Math.floor(m / 60), r = Math.round((m % 60) / 5) * 5; return r === 60 ? (h + 1) + ' hr' : h + ' hr' + (r ? ' ' + r + ' min' : ''); };
const describe = () => [LEN[st.len][0], ...[...st.add].map(k => ADD[k][0]), ...Object.keys(STEP).filter(k => st[k]).map(k => STEP[k][0] + ' on ' + st[k])].join(', ') + ' · $' + total()[0];
let shown = 95, raf;
function preset(s) { st.len = s.len; st.add = new Set(s.add); st.charm = s.charm || 0; st.paint = s.paint || 0; draw(); }
function draw() {
  $('#len' + st.len).checked = true; for (const k in ADD) $('#add-' + k).checked = st.add.has(k); for (const k in STEP) $('#q-' + k).textContent = st[k];
  const [p, m] = total(); $('#dur').textContent = 'About ' + time(m); $('#dep').textContent = `$25 deposit now, $${p - 25} in the chair`;
  cancelAnimationFrame(raf); const a = shown, t0 = performance.now(); const go = t => { const x = calm ? 1 : Math.min(1, (t - t0) / 420); shown = Math.round(a + (p - a) * x); $('#sum').textContent = '$' + shown; if (x < 1) raf = requestAnimationFrame(go); }; go(t0); label();
}
$('#lens').addEventListener('change', e => { st.len = +e.target.value; picked = true; tone(st.len); draw(); });
$('#adds').addEventListener('change', e => { e.target.checked ? st.add.add(e.target.value) : st.add.delete(e.target.value); picked = true; tone(5); draw(); });
$('#adds').addEventListener('click', e => { const b = e.target.closest('[data-st]'); if (!b) return; const k = b.dataset.st; st[k] = Math.max(0, Math.min(10, st[k] + +b.dataset.d)); picked = true; tone(st[k] % 8); draw(); });

/* ---------- slot machine ---------- */
const WIN = [[11.6, 33.1, 13.3, 35.7], [27.5, 33.2, 13.2, 35.6], [43.45, 33.4, 13.1, 35.4], [59.4, 33.5, 13.1, 35.3], [75.2, 33.6, 13.1, 35.1]];
const slot = $('#slot'), cell = k => `<div><img src="img/n${k}.webp" alt="" loading="lazy"></div>`;
const reels = WIN.map((w, i) => { const d = document.createElement('div'); d.className = 'win'; d.style.cssText = `left:${w[0]}%;top:${w[1]}%;width:${w[2]}%;height:${w[3]}%`; d.innerHTML = `<div class="reel">${cell([0, 3, 2, 4, 7][i])}</div>`; slot.append(d); return d.firstChild; });
{ const P = []; for (let i = 0; i < 21; i++) P.push([3.75 + i * 4.62, 7]); for (let i = 0; i < 9; i++) P.push([96.4, 15.7 + i * 8.59]); for (let i = 20; i >= 0; i--) P.push([3.75 + i * 4.62, 93.1]); for (let i = 8; i >= 0; i--) P.push([3.75, 15.7 + i * 8.59]);
  P.forEach((p, i) => { const b = document.createElement('i'); b.className = 'bulb'; b.style.cssText = `left:${p[0]}%;top:${p[1]}%;--i:${i % 3}`; slot.append(b); }); }
let showing = [0, 3, 2, 4, 7], spins = 0;
async function spin() {
  if (spinning) return; spinning = true; picked = true; spins++; look = -1;
  slot.classList.remove('win5'); $('#res').textContent = 'SPINNING'; $('#say').textContent = 'Here we go.'; $('#go').disabled = true;
  $('#lever').classList.add('pull'); click(140); setTimeout(() => $('#lever').classList.remove('pull'), 330);
  $$('#grid .set,#sw button').forEach(b => b.setAttribute('aria-pressed', false));
  // every third pull lands five of a kind, so people get to see the big moment
  const five = spins % 3 === 0, j = Math.floor(Math.random() * 8); let out = FINGERS.map(() => five ? j : Math.floor(Math.random() * 8)); if (!five && out.every(k => k === out[0])) out[4] = (out[4] + 3) % 8;
  await Promise.all(reels.map(async (r, i) => {
    const n = 12 + i * 5, dur = calm ? 0 : 1100 + i * 430, list = [out[i], ...Array.from({ length: n - 1 }, () => Math.floor(Math.random() * 8)), showing[i]];
    r.innerHTML = list.map(cell).join('').replaceAll(' loading="lazy"', '');
    if (dur) await r.animate([{ transform: `translateY(-${n * 100}%)`, filter: 'blur(0)' }, { filter: 'blur(2.5px)', offset: .18 }, { filter: 'blur(1.5px)', offset: .7 }, { transform: 'translateY(4%)', filter: 'blur(0)', offset: .93 }, { transform: 'translateY(0)', filter: 'blur(0)' }], { duration: dur, easing: 'cubic-bezier(.3,.1,.25,1)', fill: 'both' }).finished.then(a => a.cancel());
    r.innerHTML = cell(out[i]); showing[i] = out[i]; click(320 + i * 60); light(out[i]); paint(i, out[i]);
  }));
  spinning = false; $('#go').disabled = false; await wait(60);
  const uniq = [...new Set(out)];
  if (uniq.length === 1) { preset(SETS[out[0]]); $('#res').textContent = SETS[out[0]].n.toUpperCase(); $('#say').textContent = 'Five of a kind! ' + SETS[out[0]].n + ' is on the hand.'; slot.classList.add('win5'); $$('#grid .set,#sw button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.k === out[0])); [0, 2, 4, 7].forEach((x, i) => setTimeout(() => tone(x), i * 110)); gems(); window.orbSay?.('five'); }
  else { const add = new Set(uniq.flatMap(k => SETS[k].add)); preset({ len: Math.max(...uniq.map(k => SETS[k].len)), add: [...add], charm: 2 * out.filter(k => k === 4).length, paint: 2 * out.filter(k => k === 5).length }); $('#res').textContent = 'FREESTYLE MIX'; $('#say').textContent = 'Freestyle mix, $' + total()[0] + '. Love it or pull again.'; }
}
$('#go').onclick = spin; $('#lever').onclick = spin;
function gems() { // a short shower of the winning charms
  if (calm) return; const r = slot.getBoundingClientRect();
  for (let i = 0; i < 26; i++) { const g = new Image(); g.alt = ''; g.src = `img/v${[4, 6, 7][i % 3]}.webp`; const s = 20 + Math.random() * 26; g.style.cssText = `position:fixed;z-index:60;width:${s}px;left:${r.left + r.width * (.2 + Math.random() * .6)}px;top:${r.top + r.height * .3}px;pointer-events:none`; document.body.append(g); const x = (Math.random() - .5) * 420, y = -160 - Math.random() * 220; g.animate([{ transform: 'translate(0,0) scale(.3)' }, { transform: `translate(${x * .7}px,${y}px) rotate(${x}deg)`, offset: .38, easing: 'ease-in' }, { transform: `translate(${x}px,${innerHeight}px) rotate(${x * 2}deg)`, opacity: .9 }], { duration: 1700 + Math.random() * 800, easing: 'ease-out' }).onfinish = () => g.remove(); }
}

/* ---------- sound, off until asked ---------- */
let ac = null; const NOTE = [523, 587, 659, 784, 880, 1047, 1175, 1319];
function ping(f, d, v, type = 'sine') { if (!ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d); }
const tone = k => { ping(NOTE[k], .5, .07); ping(NOTE[k] * 2.01, .3, .03); }, click = f => ping(f, .07, .09, 'triangle');
$('#snd').onclick = e => { ac = ac ? (ac.close(), null) : new (window.AudioContext || webkitAudioContext)(); e.target.textContent = ac ? 'Sound on' : 'Sound off'; e.target.setAttribute('aria-pressed', !!ac); tone(4); };

/* ---------- scroll: one engine (Lenis + GSAP), calm mode turns it all off ---------- */
let lenis = null, mm = null; gsap.registerPlugin(ScrollTrigger); const ticks = [];
window.goTo = el => { const y = el.getBoundingClientRect().top + scrollY + (el.id === 'home' ? 0 : 24); if (lenis) lenis.scrollTo(y, { duration: Math.min(2.1, 1 + Math.abs(y - scrollY) / 4200), easing: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2 }); else scrollTo({ top: y, behavior: calm ? 'auto' : 'smooth' }); };
// headings: words switch on one by one, like bulbs
$$('.sec h2').forEach(h => { const t = h.textContent; h.setAttribute('aria-label', t); h.innerHTML = ''; t.split(' ').forEach((w, i, a) => { const s = document.createElement('span'); s.className = 'w'; s.setAttribute('aria-hidden', 'true'); s.textContent = w; h.append(s, i < a.length - 1 ? ' ' : ''); }); });
function choreograph() {
  const wide = innerWidth >= 1100, on = (trigger, start, end, scrub = .8) => ({ trigger, start, end, scrub });
  mm = gsap.context(() => {
    // the LED strips run on their own and speed up with your scroll
    $$('.led p').forEach((p, i) => { const t = gsap.fromTo(p, { xPercent: i ? -50 : 0 }, { xPercent: i ? 0 : -50, duration: 36, ease: 'none', repeat: -1 }); ticks.push(t); });
    ScrollTrigger.create({ onUpdate: s => { const v = Math.min(5, Math.abs(s.getVelocity()) / 420); ticks.forEach(t => { gsap.to(t, { timeScale: 1 + v, duration: .2, overwrite: true }); gsap.to(t, { timeScale: 1, duration: 1.2, delay: .25 }); }); } });
    gsap.to('.satin', { scale: 1.28, rotation: wide ? 5 : 0, ease: 'none', scrollTrigger: on(document.body, 'top top', 'bottom bottom', 1) });
    // hero opens up as you leave
    const hero = gsap.timeline({ scrollTrigger: on('#home', 'top top', 'bottom 12%', .6) });
    hero.to('#home h1 span', { x: wide ? '-16vw' : '-30vw', opacity: .1 }, 0).to('.neon', { x: wide ? '9vw' : 0, y: '-7vh', rotation: 7 }, 0).to('.zuri', { y: '9vh', scale: 1.09 }, 0).to('.hl', { y: -70, opacity: 0, duration: .3 }, 0).to('.hr', { y: -40, opacity: 0, duration: .3 }, 0);
    $$('.sec h2').forEach(h => gsap.timeline({ scrollTrigger: { trigger: h, start: 'top 88%' } }).from(h.children, { opacity: .06, filter: 'blur(7px)', y: 14, duration: .5, stagger: .075, ease: 'power2.out', clearProps: 'filter,transform' }).add(() => h.classList.add('lit'), .3).add(() => h.classList.remove('lit'), '+=1'));
    $$('.lead').forEach(e => gsap.from(e, { opacity: 0, y: 18, duration: .8, scrollTrigger: { trigger: e, start: 'top 90%' } }));
    // sets flip up like swatches
    gsap.from('.set', { rotationY: -78, x: -30, opacity: 0, transformPerspective: 900, transformOrigin: '0% 50%', duration: .9, stagger: .07, ease: 'power3.out', scrollTrigger: { trigger: '#grid', start: 'top 84%' }, clearProps: 'transform,opacity' });
    // photos open like a swatch fan
    $$('#gal button').forEach((b, i) => gsap.from(b, { x: -i * (wide ? 215 : 120), rotation: -26 + i * 9, y: 60, transformOrigin: '50% 130%', ease: 'none', scrollTrigger: on('#gal', 'top 96%', 'top 38%', .7) }));
    gsap.timeline({ scrollTrigger: on('.who', 'top 92%', 'top 34%') }).from('.ring', { scale: .35, rotation: -50 }, 0).from('.who h2', { x: 90 }, 0).from('.who p,.who ul', { x: 60, opacity: 0, stagger: .08 }, .15);
    // the length chart grows like nails
    gsap.from('.build', { y: 90, rotationX: -16, transformPerspective: 1200, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.build', start: 'top 90%' }, clearProps: 'transform' });
    gsap.from('.lens img', { scaleY: .1, transformOrigin: '50% 100%', duration: 1.1, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '#lens', start: 'top 82%' }, clearProps: 'transform' });
    gsap.from('.up div', { y: 40, opacity: 0, stagger: .08, duration: .7, scrollTrigger: { trigger: '.up', start: 'top 92%' }, clearProps: 'transform' });
    $$('.rules li').forEach((li, i) => { const t = gsap.timeline({ scrollTrigger: { trigger: li, start: 'top 92%' }, delay: (i % 3) * .09 }); t.from(li, { opacity: 0, x: i % 2 ? 50 : -50, duration: .7, ease: 'power3.out', clearProps: 'transform' }).from(li.querySelector('img'), { y: -90, rotation: i % 2 ? 40 : -40, opacity: 0, duration: .8, ease: 'back.out(1.8)', clearProps: 'transform' }, .15); });
    gsap.from('.mach', { rotationX: 48, y: 150, scale: .82, transformPerspective: 1300, transformOrigin: '50% 100%', ease: 'none', scrollTrigger: on('.mw', 'top 100%', wide ? 'top 52%' : 'top 74%', .5) });
    gsap.from('.faq details', { opacity: 0, x: -44, stagger: .07, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: '.faq', start: 'top 86%' }, clearProps: 'transform' });
    gsap.from('.form', { y: 110, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.form', start: 'top 92%' }, clearProps: 'transform' });
    gsap.from('.two', { xPercent: -30, ease: 'none', scrollTrigger: on('.two', 'top bottom', 'top 45%') });
    // the hand slides in from the right (CSS), then stays upright and calm; only the nails change
  });
}
function motion() {
  document.body.classList.toggle('calm', calm); $('#mot').textContent = calm ? 'Motion off' : 'Motion on'; $('#mot').setAttribute('aria-pressed', !calm);
  if (calm) { lenis?.destroy(); lenis = null; mm?.revert(); mm = null; ticks.length = 0; }
  else { if (!lenis && window.Lenis && matchMedia('(hover:hover)').matches) { lenis = new Lenis({ lerp: .085 }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis?.raf(t * 1000)); gsap.ticker.lagSmoothing(0); } if (!mm) choreograph(); }
}
$('#mot').onclick = () => { calm = !calm; motion(); };
let ww = innerWidth, rz; addEventListener('resize', () => { if (innerWidth === ww) return; ww = innerWidth; clearTimeout(rz); rz = setTimeout(() => { if (mm) { mm.revert(); ticks.length = 0; choreograph(); } ScrollTrigger.refresh(); }, 250); });
const nav = $('#nav'), mb = $('#mb'), menu = v => { nav.classList.toggle('open', v); mb.setAttribute('aria-expanded', v); mb.setAttribute('aria-label', v ? 'Close menu' : 'Menu'); document.body.style.overflow = v ? 'hidden' : ''; };
mb.onclick = () => menu(!nav.classList.contains('open')); addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); mb.focus(); } });
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; const t = $(a.getAttribute('href')); if (!t) return; e.preventDefault(); menu(false); goTo(t); });
let last = 0; const stage = $('#stage'), plate = $('#plate');
function onScroll() { const y = scrollY, h = $('#home').offsetHeight, end = $('footer').getBoundingClientRect().top, bk = $('#book').getBoundingClientRect().top, sp = $('#spin').getBoundingClientRect(); $('#top').classList.toggle('up', y > last + 2 && y > 300); if (Math.abs(y - last) > 2) last = y; stage.classList.toggle('on', y > h * .32); plate.classList.toggle('on', y > h * .8 && bk > innerHeight * .75 && end > innerHeight && !(innerWidth < 1100 && sp.top < innerHeight * .4 && sp.bottom > innerHeight * .5)); if (end < innerHeight) stage.style.top = `calc(7vh - ${innerHeight - end}px)`; else stage.style.top = ''; }
addEventListener('scroll', onScroll, { passive: true });
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !picked && !spinning) { const k = +e.target.dataset.set; if (k !== look) { preset(SETS[k]); wear(k); } } }), { rootMargin: '-45% 0px -45% 0px' }); $$('[data-set]').forEach(s => seen.observe(s));
$('#gn').onclick = () => $('#gal').scrollBy({ left: 500, behavior: calm ? 'auto' : 'smooth' }); $('#gp').onclick = () => $('#gal').scrollBy({ left: -500, behavior: calm ? 'auto' : 'smooth' });
// buttons lean toward the mouse
if (matchMedia('(hover:hover)').matches) $$('.btn').forEach(b => { b.addEventListener('pointermove', e => { if (calm) return; const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .2}px ${(e.clientY - r.top - r.height / 2) * .3}px`; }); b.addEventListener('pointerleave', () => b.style.translate = ''); });
if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', e => { const t = $('#torch'); t.style.opacity = calm ? 0 : 1; t.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; }, { passive: true });

/* ---------- booking form (demo) ---------- */
$('#f-pic').onchange = e => { const f = e.target.files[0], p = $('#prev'); p.hidden = !f; if (f) p.src = URL.createObjectURL(f); };
{ const d = new Date(); d.setDate(d.getDate() + 1); $('#f-day').min = [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-'); }
$('#form').onsubmit = e => {
  e.preventDefault(); const msg = `Hi Zuri, it's ${$('#f-name').value}. I'd love ${names()} (${describe()}) on ${$('#f-day').value}, ${$('#f-time').value.toLowerCase()}.` + ($('#f-note').value ? ' ' + $('#f-note').value : '');
  const f = $('#form'); f.innerHTML = '<div class="done" tabindex="-1"><h3>That is how it will look</h3><p class="lead">This is a demo, so nothing was sent. On the live site, Zuri gets this message:</p><pre></pre><button type="button" class="btn">Copy the message</button></div>'; f.querySelector('pre').textContent = msg; f.firstChild.focus();
  f.querySelector('button').onclick = async ev => { try { await navigator.clipboard.writeText(msg); ev.target.textContent = 'Copied'; } catch { ev.target.textContent = 'Select the text to copy'; } };
};

/* ---------- loader: the neon sign lights up with the real load, then becomes the sign on the wall ---------- */
(async () => {
  preset(SETS[0]); wear(0); onScroll();
  const need = ['zuri', 'zurilight', 'neon-core', 'neon-halo', innerWidth < 1100 ? 'satin-s' : 'satin', 'hand', 'handlight'].map(n => `img/${n}.webp`).concat(BOX.map((_, i) => tipSrc(0, i)));
  let done = 0, fonts = 0; need.forEach(u => { const im = new Image(); im.onload = im.onerror = () => done++; im.src = u; }); document.fonts.ready.then(() => fonts = 1);
  const L = $('#load'), svg = L.querySelector('svg'), paths = [...L.querySelectorAll('#mk path')], len = paths.map(p => p.getTotalLength()), all = len.reduce((a, b) => a + b), spark = $('#spark'), T = calm ? 1 : 2300;
  scrollTo(0, 0); paths.forEach((p, i) => { p.style.strokeDasharray = len[i] + ' ' + (len[i] + 200); p.style.strokeDashoffset = len[i] + 60; });
  const draw = v => { let d = v * all; L.style.setProperty('--p', v); $('#pct').textContent = String(Math.round(v * 100)).padStart(3, '0'); for (let i = 0; i < paths.length; i++) { const k = Math.max(0, Math.min(len[i], d)); paths[i].style.strokeDashoffset = k ? len[i] - k : len[i] + 60; if (d > 0 && d <= len[i]) { const q = paths[i].getPointAtLength(k); spark.setAttribute('cx', q.x * 2 - 141); spark.setAttribute('cy', q.y * 2 - 118); } d -= len[i]; } };
  await new Promise(r => { let v = 0, t0 = performance.now(), prev = t0; const tick = now => { const real = now - t0 > 6000 ? 1 : (done + fonts) / (need.length + 1); v = Math.min(1, Math.max(v, Math.min(real, v + (now - prev) / T))); prev = now; draw(v); v < 1 ? requestAnimationFrame(tick) : r(); }; requestAnimationFrame(tick); });
  const sign = $('.neon'), ready = () => { sign.classList.add('on'); L.remove(); motion(); setTimeout(() => window.orbHello?.(), 3200); for (let k = 1; k < 8; k++) for (let i = 0; i < 5; i++) new Image().src = tipSrc(k, i); };
  spark.remove(); L.classList.add('out'); root.classList.add('go');
  if (calm) return void setTimeout(ready, 350);
  $('#lit').classList.add('buzz'); tone(2); const a = svg.getBoundingClientRect(), b = sign.getBoundingClientRect(), k = b.width / a.width;
  svg.animate([{ transform: 'none' }, { transform: `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${b.top + b.height / 2 - a.top - a.height / 2}px) scale(${k})` }], { duration: 1050, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'forwards' }).finished.then(ready);
})();
{ const ph = $('#f-phone'), ok = () => { const n = ph.value.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, ''); ph.setCustomValidity(!ph.value || n.length === 10 ? '' : 'Please type a 10 digit phone number.'); }; ph.addEventListener('input', ok); }
