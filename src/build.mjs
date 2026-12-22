// Builds the four language pages into site/. Run: node src/build.mjs
import { writeFileSync, mkdirSync, copyFileSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { content, config } from './content.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const langs = Object.keys(content);
// Changes whenever the file changes, so returning visitors never get a stale copy
const ver = f => createHash('sha1').update(readFileSync(`${root}src/${f}`)).digest('hex').slice(0, 8);
const digits = config.phone.replace(/\D/g, '');
const site = config.siteUrl.replace(/\/$/, '');
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const wa = text => `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
const path = l => (l === 'en' ? '' : l + '/');

const mark = (cls = '') => `<svg class="mark ${cls}" viewBox="20 20 160 160" aria-hidden="true"><path class="wv" pathLength="1" d="M40 40C85 40 78 100 100 100S115 160 160 160"/><path class="b1" d="M40 160V40"/><path class="b2" d="M160 160V40"/></svg>`;
const edge = `<svg class="edge" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 52C190 10 330 84 540 48S880 4 1090 36S1330 66 1440 24V80H0Z"/></svg>`;
const icon = {
  li: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.500 3A1.500 1.500 0 0 0 3 4.500v15A1.500 1.500 0 0 0 4.500 21h15a1.500 1.500 0 0 0 1.500-1.500v-15A1.500 1.500 0 0 0 19.500 3Zm1.300 7h2.500v8H5.800Zm1.250-4a1.450 1.450 0 1 1 0 2.900 1.450 1.450 0 0 1 0-2.900ZM10 10h2.400v1.100c.4-.7 1.300-1.300 2.500-1.300 2.500 0 3.100 1.600 3.100 3.800V18h-2.500v-3.900c0-1 0-2.200-1.400-2.200s-1.600 1-1.600 2.100v4H10Z"/></svg>',
  wa: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.200 8.200 0 0 1-4.200-1.150l-.3-.180-3 .800.800-2.900-.200-.300A8.200 8.200 0 1 1 12 20.200Zm4.700-6.100c-.260-.130-1.520-.750-1.760-.840-.230-.080-.400-.130-.570.130-.170.260-.660.840-.810 1-.150.170-.300.200-.560.070a7 7 0 0 1-3.500-3.060c-.260-.450.260-.420.750-1.400.080-.170.040-.310-.020-.440-.070-.130-.580-1.400-.800-1.900-.200-.500-.420-.430-.570-.440h-.490c-.170 0-.450.060-.680.320-.230.250-.900.870-.900 2.130s.920 2.470 1.040 2.640c.130.170 1.800 2.760 4.370 3.870 1.630.700 2.260.760 3.080.640.490-.070 1.520-.620 1.730-1.220.220-.600.220-1.110.150-1.220-.060-.110-.230-.170-.490-.300Z"/></svg>',
  arrow: '<svg class="ic arr" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6"/></svg>',
  check: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
};

function page(l) {
  const c = content[l], up = l === 'en' ? '' : '../', a = up + 'assets/';
  const img = (n, w, h, alt = '', lazy = true) => `<img src="${a}img/${n}.webp" width="${w}" height="${h}" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ''} decoding="async">`;
  const post = n => img('p-' + n, 560, 560);
  const shots = ['ember', 'noir', 'pulse', 'haven', 'blueroute'];
  const switcher = `<nav class="langs" aria-label="${c.langs}">${['ar', 'en', 'de', 'fr'].map(k => `<a href="${up}${path(k)}index.html" lang="${k}" hreflang="${k}" data-lang="${k}" aria-label="${content[k].name}" title="${content[k].name}"${k === l ? ' aria-current="page"' : ''}>${k === 'ar' ? 'ع' : k.toUpperCase()}</a>`).join('')}</nav>`;
  const msg0 = `${c.help.hi}\n• ${c.help.list[0][2]}`;

  const visuals = [
    `<div class="v-web">${img('haven', 1440, 917)}${img('ember', 1440, 917)}</div>`,
    `<div class="v-posts">${post('burger')}${post('sale')}${post('bakery')}</div>`,
    `<div class="v-copy">${['en', 'ar', 'fr', 'de'].map(k => `<p lang="${k}" dir="${content[k].dir}">${content[k].hero.h.replace(/<\/?em>/g, '')}</p>`).join('')}</div>`,
    `<div class="v-plan"><b>${c.services.plan}</b><div>${Array.from({ length: 28 }, (_, i) => { const m = { 1: 'coffee', 4: 'gym', 8: 'ship', 10: 'noir', 13: 'nails', 15: 'home', 19: 'pasta', 22: 'bag', 25: 'menu' }[i]; return `<i>${m ? post(m) : ''}</i>`; }).join('')}</div></div>`,
  ];

  const seo = site ? `
<link rel="canonical" href="${site}/${path(l)}">
${langs.map(k => `<link rel="alternate" hreflang="${k}" href="${site}/${path(k)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${site}/">
<meta property="og:url" content="${site}/${path(l)}">
<meta property="og:image" content="${site}/assets/img/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">` : '';
  const redirect = l === 'en' ? `try{var k=localStorage.getItem('nw-lang'),n=(navigator.language||'').slice(0,2);if(!k&&!location.hash&&/^(ar|de|fr)$/.test(n))location.replace(n+'/index.html')}catch(e){}` : '';

  return `<!DOCTYPE html>
<html lang="${l}" dir="${c.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(c.title)}</title>
<meta name="description" content="${esc(c.desc)}">
<meta property="og:title" content="${esc(c.title)}">
<meta property="og:description" content="${esc(c.desc)}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#0B1530">${seo}
<link rel="icon" href="${a}img/icon.svg" type="image/svg+xml">
<link rel="preload" href="${a}fonts/${l === 'ar' ? 'cairo' : 'space-grotesk'}.woff2" as="font" type="font/woff2" crossorigin>
<script>${redirect}document.documentElement.className='js'+(matchMedia('(prefers-reduced-motion:reduce)').matches?'':' motion')</script>
<link rel="stylesheet" href="${a}style.css?v=${ver('style.css')}">
</head>
<body>
<a class="skip" href="#about">${c.skip}</a>
<header class="top">
  <a class="logo" href="#top" aria-label="Northwave Digital">${mark()}<span dir="ltr"><b>NORTHWAVE</b><small>DIGITAL</small></span></a>
  <nav class="links" id="links">${Object.entries(c.nav).map(([k, v]) => `<a href="#${k}">${v}</a>`).join('')}</nav>
  ${switcher}
  <button class="burger" aria-expanded="false" aria-controls="links" aria-label="${c.menu}"><i></i><i></i></button>
  <span class="bar" aria-hidden="true"></span>
</header>

<main>
<section class="hero navy" id="top">
  <div class="pin">
    <svg class="waves" aria-hidden="true" viewBox="0 0 1440 300" preserveAspectRatio="none"><path d="M0 190C200 130 380 250 620 180S1000 110 1200 170S1380 210 1440 150"/><path d="M0 215C210 160 390 270 640 205S1020 140 1210 200S1390 235 1440 180"/><path d="M0 240C220 190 400 285 660 230S1040 170 1220 225S1400 255 1440 210"/></svg>
    <div class="hero-in">
      <div class="hero-t">
        <h1>${c.hero.h}</h1>
        <p>${c.hero.p}</p>
        <div class="btns"><a class="btn" href="${esc(wa(c.help.hi0))}" target="_blank" rel="noopener">${icon.wa}${c.hero.cta}</a><a class="btn ghost" href="#work">${c.hero.work}</a></div>
      </div>
      <div class="hero-n">${mark('big')}</div>
    </div>
    <div class="flood"><p class="h1">${c.statement.split(' ').map(w => `<span>${w}</span>`).join(' ')}</p></div>
  </div>
</section>

<section class="paper about" id="about">${edge}
  <div class="wrap two">
    <div class="lead">${c.about.p.map(p => `<p data-r>${p}</p>`).join('')}</div>
    <dl class="do">${c.about.do.map(([h, p]) => `<div data-r><dt>${h}</dt><dd>${p}</dd></div>`).join('')}</dl>
  </div>
  <div class="wrap mv">${[c.about.mission, c.about.vision].map(([h, p]) => `<div data-r><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
</section>

<section class="paper services" id="services">
  <div class="wrap"><h2 data-r>${c.services.h}</h2>
  <div class="stack">${c.services.list.map(([h, li], i) => `
    <article class="card k${i + 1}" style="--i:${i}"><div><h3>${h}</h3><ul>${li.map(x => `<li>${x}</li>`).join('')}</ul></div><div class="vis" aria-hidden="true">${visuals[i]}</div></article>`).join('')}
  </div></div>
</section>

<section class="teal start" id="start">${edge}
  <div class="wrap">
    <div class="sh"><h2 data-r>${c.start.h}</h2><p data-r>${c.start.p}</p></div>
    <div class="pack">${c.start.parts.map(([h, p], i) => `
      <article><div class="pv" aria-hidden="true">${[img('haven', 1440, 917), `<div class="bk">${mark()}<i></i><i></i><i></i><b>Aa</b></div>`, `<div class="fan">${post('coffee')}${post('bakery')}${post('gym')}</div>`][i]}</div><h3>${h}</h3><p>${p}</p></article>`).join('<span class="plus" aria-hidden="true"></span>')}</div>
    <div class="sf" data-r><p>${c.start.note}</p><a class="btn dark" href="${esc(wa(c.start.msg))}" target="_blank" rel="noopener">${icon.wa}${c.start.cta}</a></div>
  </div>
</section>

<section class="navy help" id="help">${edge}
  <div class="wrap">
    <h2 data-r>${c.help.h}</h2><p class="sub" data-r>${c.help.p}</p>
    <div class="ask">
      <div class="opts">${c.help.list.map(([q, s, m], i) => `<button type="button" data-r data-m="${esc(m)}" aria-pressed="${i === 0}"><span class="tick">${icon.check}</span><span><b>${q}</b><small>${s}</small></span></button>`).join('')}</div>
      <div class="chat" data-r data-hi="${esc(c.help.hi)}" data-hi0="${esc(c.help.hi0)}" data-wa="${digits}">
        <h3>${c.help.preview}</h3>
        <p class="bubble" aria-live="polite">${msg0}</p>
        <a class="btn" href="${esc(wa(msg0))}" target="_blank" rel="noopener">${icon.wa}${c.help.send}</a>
      </div>
    </div>
  </div>
</section>

<section class="paper work" id="work">${edge}
  <div class="pin">
    <div class="wrap wh"><h2 data-r>${c.work.h}</h2><p class="note">${c.work.note}</p></div>
    <div class="rail" tabindex="0" role="region" aria-label="${c.nav.work}"><div class="track">${c.work.list.map(([ind, n, p], i) => `
      <figure>${img(shots[i], 1440, 917, `${n}: ${ind}`)}<figcaption><h3>${ind}</h3><p><b dir="ltr">${n}</b> ${p}</p></figcaption></figure>`).join('')}
      <div class="more"><h3>${c.work.more[0]}</h3><p>${c.work.more[1]}</p><a class="btn dark" href="#contact">${c.nav.contact}${icon.arrow}</a></div></div></div>
  </div>
</section>

<section class="navy liner">${edge}
  <div class="wrap two">
    <div><h2 data-r>${c.liner.h}</h2><p class="sub" data-r>${c.liner.p}</p>
      <div class="stats" data-r>${c.liner.stats.map(([n, t]) => `<p><b dir="ltr">${n}</b>${t}</p>`).join('')}</div>
      <ul class="ticks" data-r>${c.liner.list.map(x => `<li>${icon.check}${x}</li>`).join('')}</ul>
      <a class="btn" data-r href="${config.liner}" target="_blank" rel="noopener">${c.liner.link}${icon.arrow}</a></div>
    <div class="screens"><div data-p="-.05">${img('liner-rates', 1440, 900, c.liner.alt[0])}</div><div data-p=".12">${img('liner-tonnage', 1440, 900, c.liner.alt[1])}</div></div>
  </div>
</section>

<section class="paper studio">${edge}
  <div class="wrap"><h2 data-r>${c.studio.h}</h2><p class="sub" data-r>${c.studio.p}</p></div>
  <div class="reels" dir="ltr" role="img" aria-label="${esc(c.studio.alt)}">
    <div data-x="-1">${['burger', 'sale', 'gym', 'home', 'ship', 'coffee', 'noir', 'bakery', 'nails'].map(post).join('')}</div>
    <div data-x="1">${['menu', 'bag', 'pasta', 'nails', 'bakery', 'noir', 'burger', 'ship', 'gym'].map(post).join('')}</div>
  </div>
  <div class="wrap kit" data-r>${mark()}<p>${c.studio.kit}</p><span class="sw" aria-hidden="true"><i></i><i></i><i></i><i></i></span></div>
</section>

<section class="navy film">${edge}
  <div class="wrap"><h2 data-r>${c.film.h}</h2>
  <div class="screen"><video src="${a}intro-${l === 'ar' ? 'ar' : 'en'}.mp4" poster="${a}img/poster-${l === 'ar' ? 'ar' : 'en'}.webp" preload="none" playsinline width="1920" height="1080"></video><button class="play" type="button" aria-label="${c.film.play}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.200v13.600a.8.8 0 0 0 1.200.700l11-6.800a.8.8 0 0 0 0-1.400l-11-6.800a.8.8 0 0 0-1.200.700Z"/></svg></button></div></div>
</section>

<section class="paper process" id="process">${edge}
  <div class="wrap"><h2 data-r>${c.process.h}</h2>
    <ol class="steps"><li class="river" aria-hidden="true" role="presentation">${['', 'on'].map(k => `<svg class="${k}" viewBox="0 0 240 1000" preserveAspectRatio="none"><path d="M120 0C120 60 200 60 200 125S40 310 40 375S200 560 200 625S40 810 40 875S120 940 120 1000"/></svg>`).join('')}</li>
    ${c.process.list.map(([h, p], i) => `<li class="step"><span class="num" aria-hidden="true">${i + 1}</span><i class="node"></i><div data-r><h3>${h}</h3><p>${p}</p></div></li>`).join('')}</ol>
    <div class="get" data-r><h3>${c.process.getH}</h3><ul class="ticks">${c.process.get.map(x => `<li>${icon.check}${x}</li>`).join('')}</ul></div>
    <div class="why">${c.process.why.map(([h, p]) => `<div data-r><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
  </div>
</section>

<section class="navy contact" id="contact">${edge}
  <div class="wrap">
    <h2 class="h1" data-r>${c.contact.h}</h2><p class="sub" data-r>${c.contact.p}</p>
    <div class="two">
      <div class="ways">
        <div data-r><a href="${esc(wa(c.help.hi0))}" target="_blank" rel="noopener"><small>${c.contact.wa}</small><b dir="ltr">${config.phone}</b></a><button type="button" data-copy="+${digits}" data-done="${c.contact.copied}">${c.contact.copy}</button></div>
        <div data-r><a href="mailto:${config.email}"><small>${c.contact.mail}</small><b dir="ltr">${config.email}</b></a><button type="button" data-copy="${config.email}" data-done="${c.contact.copied}">${c.contact.copy}</button></div>
        <p class="btns" data-r><a class="btn" href="${esc(wa(c.help.hi0))}" target="_blank" rel="noopener">${icon.wa}${c.hero.cta}</a><a class="btn ghost" href="tel:+${digits}">${c.contact.call}</a>${config.linkedin ? `<a class="btn ghost" href="${esc(config.linkedin)}" target="_blank" rel="noopener">${icon.li}${c.contact.li}</a>` : ''}</p>
      </div>
      <div class="who" data-r>${img('momen', 600, 600, c.contact.name)}<div><small>${c.contact.role}</small><h3>${c.contact.name}</h3><p>${c.contact.bio}</p></div></div>
    </div>
  </div>
  <footer class="wrap">${mark()}<span>© ${new Date().getFullYear()} Northwave Digital</span><span>${c.contact.place}</span>${config.linkedin ? `<a class="soc" href="${esc(config.linkedin)}" target="_blank" rel="noopener" aria-label="${c.contact.li}">${icon.li}</a>` : ''}${switcher}</footer>
</section>
</main>
<a class="float" href="${esc(wa(c.help.hi0))}" target="_blank" rel="noopener" aria-label="${c.hero.cta}">${icon.wa}</a>
<script src="${a}main.js?v=${ver('main.js')}"></script>
</body>
</html>
`;
}

for (const l of langs) {
  mkdirSync(`${root}site/${path(l)}`, { recursive: true });
  let html = page(l);
  if (l === 'fr') html = html.replace(/(\p{L}|<\/em>) ([:?!])(?=[\s<"])/gu, '$1\u00a0$2');
  writeFileSync(`${root}site/${path(l)}index.html`, html);
}
mkdirSync(`${root}site/assets/img`, { recursive: true });
writeFileSync(`${root}site/assets/img/icon.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" rx="44" fill="#0B1530"/><g transform="translate(20 20) scale(.8)" fill="none" stroke-width="26" stroke-linecap="round"><path d="M40 40C85 40 78 100 100 100S115 160 160 160" stroke="#2EE6D6"/><path d="M40 160V40M160 160V40" stroke="#fff"/></g></svg>`);
for (const f of ['style.css', 'main.js']) copyFileSync(`${root}src/${f}`, `${root}site/assets/${f}`);
if (site) {
  writeFileSync(`${root}site/404.html`, `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | Northwave Digital</title><link rel="icon" href="${site}/assets/img/icon.svg"><link rel="stylesheet" href="${site}/assets/style.css"></head><body><main class="navy" style="min-height:100vh;display:grid;place-content:center;justify-items:center;gap:28px;padding:24px;text-align:center">${mark('nf')}<h1>Page not found</h1><p lang="ar" dir="rtl">الصفحة غير موجودة</p><p class="btns" style="justify-content:center"><a class="btn" href="${site}/">Home</a><a class="btn ghost" lang="ar" href="${site}/ar/">الرئيسية</a></p></main></body></html>`);
  writeFileSync(`${root}site/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${langs.map(k => `<url><loc>${site}/${path(k)}</loc></url>`).join('')}</urlset>`);
  writeFileSync(`${root}site/robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
}
console.log('Built', langs.join(', '));
