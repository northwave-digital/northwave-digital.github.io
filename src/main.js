(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, motion = root.classList.contains('motion');
  const rtl = root.dir === 'rtl' ? -1 : 1;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const span = (p, a, b) => clamp((p - a) / (b - a));
  const top = $('.top'), bar = $('.bar'), float = $('.float');

  // Menu
  const burger = $('.burger');
  const menu = on => { top.classList.toggle('open', on); burger.setAttribute('aria-expanded', on); document.body.style.overflow = on ? 'hidden' : ''; };
  burger.onclick = () => menu(!top.classList.contains('open'));
  $('.links').onclick = e => { if (e.target.closest('a')) menu(false); };
  addEventListener('keydown', e => { if (e.key === 'Escape' && top.classList.contains('open')) { menu(false); burger.focus(); } });
  matchMedia('(min-width:1181px)').addEventListener('change', () => menu(false));

  // Language: remember the choice and stay in the same section
  const secs = $$('section[id]');
  let here = '';
  $$('[data-lang]').forEach(a => a.addEventListener('click', () => {
    try { localStorage.setItem('nw-lang', a.dataset.lang); } catch {}
    a.hash = here && here !== 'top' ? here : '';
  }));

  // How can we help: build the WhatsApp message from the picks
  const chat = $('.chat'), opts = $$('.opts button');
  opts.forEach(b => b.onclick = () => {
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
    const picks = opts.filter(o => o.getAttribute('aria-pressed') === 'true').map(o => '• ' + o.dataset.m);
    const msg = picks.length ? [chat.dataset.hi, ...picks].join('\n') : chat.dataset.hi0;
    $('.bubble').textContent = msg;
    $('.btn', chat).href = `https://wa.me/${chat.dataset.wa}?text=${encodeURIComponent(msg)}`;
  });

  // Copy buttons
  $$('[data-copy]').forEach(b => { const label = b.textContent; b.onclick = async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); }
    catch { const r = document.createRange(); r.selectNodeContents($('b', b.parentNode)); const s = getSelection(); s.removeAllRanges(); s.addRange(r); if (!document.execCommand('copy')) return; }
    b.textContent = b.dataset.done; setTimeout(() => b.textContent = label, 1800);
  }; });

  // Video
  const screen = $('.screen'), video = $('video');
  $('.play').onclick = () => { video.controls = true; screen.classList.add('playing'); video.play(); video.focus(); };

  // Reveal on scroll, siblings slightly after one another
  if (motion) {
    $$('[data-r]').forEach(el => { const i = [...el.parentNode.children].filter(x => x.hasAttribute('data-r')).indexOf(el); el.style.setProperty('--d', Math.min(i, 5) * .07 + 's'); });
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
    $$('[data-r]').forEach(el => io.observe(el));
  }

  // Scroll-driven scenes
  const hero = $('.hero'), big = $('.big'), text = $('.hero-t'), flood = $('.flood'), words = $$('.flood span');
  const [b1, b2] = [$('.b1', big), $('.b2', big)], waves = $$('.waves path'), waveBox = $('.waves');
  const work = $('.work'), rail = $('.rail'), track = $('.track');
  const steps = $('.steps'), para = $$('[data-p]'), reels = $$('[data-x]'), reelBox = $('.reels');
  const pack = $('.pack');
  const wide = matchMedia('(min-width:900px) and (min-height:600px)');
  let vw, vh, travel = 0, dx = 0, dy = 0;

  function measure() {
    vw = root.clientWidth; vh = innerHeight;
    if (!motion) return;
    big.style.transform = '';
    const r = big.getBoundingClientRect(), p = $('.pin', hero).getBoundingClientRect();
    dx = vw / 2 - (r.left + r.width / 2); dy = vh / 2 - (r.top - p.top + r.height / 2);
    if (wide.matches) { travel = Math.max(0, track.offsetWidth - vw); work.style.height = travel + vh + 'px'; rail.scrollLeft = 0; rail.tabIndex = -1; }
    else { travel = 0; work.style.height = ''; track.style.transform = ''; rail.tabIndex = 0; }
  }

  function frame() {
    const y = scrollY, max = root.scrollHeight - vh;
    bar.style.transform = `scaleX(${clamp(y / max)})`;
    top.classList.toggle('solid', y > (motion ? (hero.offsetHeight - vh) * .37 : 60));
    float.classList.toggle('show', y > hero.offsetHeight - vh / 2 && y < max - vh * .9);
    let now = 'top';
    for (const s of secs) if (s.getBoundingClientRect().top < vh * .4) now = s.id;
    if (now !== here) { here = now; $$('.links a').forEach(a => a.classList.toggle('here', a.hash === '#' + here)); }
    if (!motion) return;

    // Hero: the bars part, the wave grows and fills the screen
    const p = clamp(y / (hero.offsetHeight - vh));
    if (y < hero.offsetHeight) {
      const t = span(p, .02, .24), z = span(p, 0, .5), e = z * z * z, m = 1 - (1 - z) ** 2;
      text.style.opacity = 1 - t; text.style.transform = `translateY(${-90 * t}px)`; text.style.visibility = t === 1 ? 'hidden' : '';
      big.style.transform = z ? `translate(${dx * m}px,${dy * m}px) rotate(${-32 * z}deg) scale(${1 + 15 * e})` : '';
      big.classList.toggle('still', z > 0);
      const part = span(p, .06, .36);
      b1.style.translate = `${-90 * part}px 0`; b2.style.translate = `${90 * part}px 0`; b1.style.opacity = b2.style.opacity = 1 - part;
      waveBox.style.opacity = 1 - span(p, .3, .5);
      const f = span(p, .4, .52);
      flood.style.opacity = f; flood.style.visibility = f ? 'visible' : 'hidden';
      words.forEach((w, i) => { const q = span(p, .5 + i / words.length * .22, .6 + i / words.length * .22); w.style.opacity = q; w.style.transform = `translateY(${(1 - q) * 50}px)`; });
    }
    if (travel) track.style.transform = `translateX(${-rtl * clamp(-work.getBoundingClientRect().top / travel) * travel}px)`;
    for (const el of para) { const r = el.parentNode.getBoundingClientRect(); if (r.top < vh && r.bottom > 0) el.style.transform = `translateY(${(r.top + r.height / 2 - vh / 2) * el.dataset.p}px)`; }
    const rb = reelBox.getBoundingClientRect();
    if (rb.top < vh && rb.bottom > 0) { const q = (vh - rb.top) / (vh + rb.height); reels.forEach(r => r.style.transform = `translateX(${q * r.dataset.x * vw * .42}px)`); }
    const pk = pack.getBoundingClientRect();
    if (pk.top < vh * 1.1 && pk.bottom > 0) pack.style.setProperty('--j', (1 - span(vh - pk.top, vh * .12, vh * .6)).toFixed(3));
    const sb = screen.getBoundingClientRect();
    if (sb.top < vh * 1.3 && sb.bottom > 0) screen.style.transform = `scale(${.72 + .28 * span(vh - sb.top, 0, vh * .7)})`;
    const st = steps.getBoundingClientRect();
    steps.style.setProperty('--p', clamp((vh * .62 - st.top) / st.height).toFixed(4));
  }

  let queued = false;
  const tick = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; frame(); }); } };
  let lastW = 0;
  addEventListener('resize', () => { if (innerWidth !== lastW || wide.matches) { lastW = innerWidth; measure(); } tick(); });
  addEventListener('scroll', tick, { passive: true });
  measure(); lastW = innerWidth; frame();
  if (location.hash.length > 1) $(location.hash)?.scrollIntoView({ behavior: 'instant' });
  document.fonts?.ready.then(() => { measure(); frame(); });
  addEventListener('load', () => { measure(); frame(); });

  // Slow moving waves behind the hero, only while they are on screen
  if (motion) {
    let on = false, id = 0;
    const draw = ms => {
      waves.forEach((w, k) => { let d = ''; for (let x = 0; x <= 1440; x += 48) d += `${x ? 'L' : 'M'}${x} ${(165 + k * 34 + Math.sin(x / 210 + ms / 2600 + k * .5) * (34 - k * 5) + Math.sin(x / 95 - ms / 3900 + k) * 9).toFixed(1)}`; w.setAttribute('d', d); });
      id = on ? requestAnimationFrame(draw) : 0;
    };
    new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !id) id = requestAnimationFrame(draw); }).observe(hero);
  }
})();
