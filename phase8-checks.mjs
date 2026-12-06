import { spawn } from 'node:child_process';

const BASE = 'http://127.0.0.1:8945';
let idc = 1;
let ws = null;
let chrome = null;

function send(id, method, params = {}) {
  ws.send(JSON.stringify({ id, method, params }));
  return Promise.race([
    new Promise((res, rej) => {
      const on = (event) => {
        const raw = typeof event === 'string' ? event : String(event?.data ?? event);
        if (!raw || raw[0] !== '{') return;
        let m; try { m = JSON.parse(raw); } catch { return; }
        if (m.id === id) { ws.removeEventListener('message', on); m.error ? rej(new Error(m.error.message)) : res(m.result); }
      };
      ws.addEventListener('message', on);
    }),
    new Promise((_, rej) => setTimeout(() => rej(new Error('timeout ' + method)), 10000)),
  ]);
}

async function ev(expr) {
  const r = await send(idc++, 'Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error('page: ' + (r.exceptionDetails.exception?.description || JSON.stringify(r.exceptionDetails)).slice(0, 300));
  return r.result.value;
}

async function openPage() {
  if (chrome) { chrome.kill(); await new Promise((r) => setTimeout(r, 600)); }
  await new Promise((res) => {
    const p = spawn('pkill', ['-9', 'chromium'], { stdio: 'ignore' });
    p.on('close', res);
  });
  await new Promise((r) => setTimeout(r, 800));
  chrome = spawn('chromium', [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
    '--remote-debugging-port=9226', '--window-size=1280,2400', BASE + '/',
  ], { stdio: ['ignore', 'ignore', 'ignore'] });
  let page = null;
  for (let i = 0; i < 40; i++) {
    try {
      const list = await (await fetch('http://127.0.0.1:9226/json/list')).json();
      page = list.find((t) => t.type === 'page' && t.url.startsWith(BASE));
      if (page) break;
    } catch { }
    await new Promise((r) => setTimeout(r, 250));
  }
  if (!page) throw new Error('page target never appeared');
  await new Promise((r) => setTimeout(r, 3000));
  for (let attempt = 0; attempt < 5; attempt++) {
    ws = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
    try {
      await send(idc++, 'Runtime.enable');
      break;
    } catch (e) {
      ws.close();
      if (attempt === 4) throw e;
      await new Promise((r) => setTimeout(r, 1200));
    }
  }
  await ev(`new Promise((r) => setTimeout(r, 900))`);
}

async function setLang(code) {
  await ev(`(function(){ document.querySelector('[data-language="${code}"]').click(); })()`);
  await ev(`new Promise((r) => setTimeout(r, 450))`);
}

const out = { pass: 0, fail: 0, lines: [] };
function check(id, ok, evidence) { out[ok ? 'pass' : 'fail']++; out.lines.push(`${ok ? 'PASS' : 'FAIL'} ${id} — ${evidence}`); }

await openPage();

// ---- 1: language switching completeness (en -> kk -> ru -> en, no reload) ----
const switchCheck = await ev(`(async function(){
  const out = {};
  const q = (s) => document.querySelector(s);
  document.querySelector('[data-language="kk"]').click();
  await new Promise((r) => setTimeout(r, 450));
  out.kkNavHome = q('.site-nav a[href="#home"] span:last-child').textContent;
  out.kkNavIcon = !!q('.site-nav a[href="#home"] svg');
  out.kkQuote = q('.hero-quote').textContent;
  out.kkAlbum = q('.album-title').textContent;
  out.kkProjCat = q('.project-card-category').textContent;
  out.kkTech = q('.project-tech')?.getAttribute('aria-label');
  out.kkMediaBtn = q('[data-media-filter="books"]').textContent;
  out.kkEmpty = q('[data-media-empty]').textContent;
  out.kkClear = q('[data-media-clear]').textContent;
  out.kkSummary = q('.timeline-details summary .summary-toggle').textContent;
  document.querySelector('[data-language="ru"]').click();
  await new Promise((r) => setTimeout(r, 450));
  out.ruQuote = q('.hero-quote').textContent;
  out.ruNavHome = q('.site-nav a[href="#home"] span:last-child').textContent;
  out.ruMediaCount = q('[data-media-count]').textContent;
  document.querySelector('[data-language="en"]').click();
  await new Promise((r) => setTimeout(r, 450));
  out.enNavHome = q('.site-nav a[href="#home"] span:last-child').textContent;
  out.enQuote = q('.hero-quote').textContent;
  return out;
})()`);
check('1-nav-icon-survives', switchCheck.kkNavIcon, `icon present after switches`);
check('1-nav-home-kk', switchCheck.kkNavHome === 'Басты бет' && switchCheck.enNavHome === 'Home', `kk=${switchCheck.kkNavHome} en=${switchCheck.enNavHome}`);
check('1-quote-kk', !switchCheck.kkQuote.includes('impossible') && switchCheck.kkQuote.length > 10, switchCheck.kkQuote.slice(0, 50));
check('1-quote-ru', !switchCheck.ruQuote.includes('impossible') && switchCheck.ruQuote.includes('невозможно'), switchCheck.ruQuote.slice(0, 50));
check('1-quote-en', switchCheck.enQuote.includes('impossible'), switchCheck.enQuote.slice(0, 50));
check('1-dynamic-cards-kk', switchCheck.kkAlbum.length > 0 && switchCheck.kkProjCat.length > 0 && switchCheck.kkTech === 'Технологиялар' && switchCheck.kkMediaBtn.length > 0 && switchCheck.kkClear.length > 0 && switchCheck.kkSummary.length > 0, JSON.stringify({ album: switchCheck.kkAlbum, cat: switchCheck.kkProjCat, tech: switchCheck.kkTech, media: switchCheck.kkMediaBtn, clear: switchCheck.kkClear, sum: switchCheck.kkSummary }));

// ---- 2: gallery images (every photo, not just covers) ----
const photoCheck = await ev(`(async function(){
  const results = [];
  for (const id of ['graduation', 'school', 'adventures', 'university', 'volunteering']) {
    document.querySelector('[data-album-open="' + id + '"]').click();
    await new Promise((r) => setTimeout(r, 300));
    let guard = 0;
    while (guard++ < 5) {
      const img = document.querySelector('[data-gallery-image]');
      results.push({ id, src: img.src.split('/').pop(), ok: img.complete && img.naturalWidth > 0 });
      const next = document.querySelector('[data-gallery-next]');
      if (next.disabled) break;
      next.click();
      await new Promise((r) => setTimeout(r, 250));
    }
    document.querySelector('[data-gallery-close]').click();
    await new Promise((r) => setTimeout(r, 250));
  }
  return { total: results.length, allLoaded: results.every((p) => p.ok), srcs: results.map((r) => r.src) };
})()`);
check('2-gallery-photos', photoCheck.total === 8 && photoCheck.allLoaded, `photos=${photoCheck.total} allLoaded=${photoCheck.allLoaded} ${photoCheck.srcs.join(',')}`);

// ---- 3: projects heading contrast ----
const headingCheck = await ev(`(function(){
  const h2 = document.querySelector('#project-title');
  const em = h2.querySelector('em');
  return { color: getComputedStyle(h2).color, emColor: getComputedStyle(em).color, text: h2.textContent.trim().replace(/\\s+/g, ' ') };
})()`);
check('3-projects-heading', headingCheck.color === 'rgb(255, 253, 248)' && headingCheck.emColor === 'rgb(206, 184, 143)' && headingCheck.text.includes('From ideas') && headingCheck.text.includes('to reality.'), JSON.stringify(headingCheck));

// ---- 4: media filters / search / clear / show more ----
const mediaCheck = await ev(`(async function(){
  const out = {};
  document.querySelector('[data-media-toolbar]').scrollIntoView({ block: 'center' });
  await new Promise((r) => setTimeout(r, 700));
  const visible = () => [...document.querySelectorAll('[data-media-item]')].filter((c) => !c.hidden && c.classList.contains('is-visible')).length;
  const present = () => [...document.querySelectorAll('[data-media-item]')].filter((c) => !c.hidden).length;
  out.initial = visible();
  document.querySelector('[data-media-filter="anime"]').click();
  await new Promise((r) => setTimeout(r, 550));
  out.anime = present();
  out.animeVisible = visible();
  out.animePressed = document.querySelector('[data-media-filter="anime"]').getAttribute('aria-pressed') === 'true';
  document.querySelector('[data-media-filter="all"]').click();
  await new Promise((r) => setTimeout(r, 550));
  out.backAll = present();
  const search = document.querySelector('[data-media-search]');
  search.value = 'zzz-no-match';
  search.dispatchEvent(new Event('input', { bubbles: true }));
  await new Promise((r) => setTimeout(r, 450));
  out.emptyShown = !document.querySelector('[data-media-empty]').hidden;
  search.value = 'naruto';
  search.dispatchEvent(new Event('input', { bubbles: true }));
  await new Promise((r) => setTimeout(r, 450));
  out.naruto = present();
  document.querySelector('[data-media-clear]').click();
  await new Promise((r) => setTimeout(r, 450));
  out.cleared = present();
  document.querySelector('[data-media-toggle]').click();
  await new Promise((r) => setTimeout(r, 550));
  out.showMore = present();
  return out;
})()`);
check('4-media-filters', mediaCheck.initial === 8 && mediaCheck.anime === 7 && mediaCheck.animeVisible === 7 && mediaCheck.animePressed && mediaCheck.backAll === 8 && mediaCheck.naruto === 1 && mediaCheck.cleared === 8 && mediaCheck.showMore === 16, JSON.stringify(mediaCheck));

// ---- 5: media card proportions ----
const proportionCheck = await ev(`(function(){
  const results = [...document.querySelectorAll('.media-artwork')].slice(0, 8).map((a) => {
    const r = a.getBoundingClientRect();
    return r.width / r.height;
  });
  return { min: Math.min(...results).toFixed(3), max: Math.max(...results).toFixed(3) };
})()`);
check('5-card-ratio', Math.abs(parseFloat(proportionCheck.min) - 2 / 3) < 0.02 && Math.abs(parseFloat(proportionCheck.max) - 2 / 3) < 0.02, JSON.stringify(proportionCheck));

// ---- 6: explore this story ----
const exploreCheck = await ev(`(async function(){
  document.querySelector('[data-media-item]').click();
  await new Promise((r) => setTimeout(r, 350));
  const link = document.querySelector('[data-media-dialog-link]');
  const hidden = link.hidden;
  const href = link.getAttribute('href') || '';
  const label = link.textContent.trim();
  document.querySelector('[data-media-close]').click();
  await new Promise((r) => setTimeout(r, 250));
  return { hidden, href, label };
})()`);
check('6-explore-hidden-no-url', exploreCheck.hidden === true && exploreCheck.href === '' && exploreCheck.label.length > 0, JSON.stringify(exploreCheck));

// ---- 7: future section layout ----
const futureCheck = await ev(`(async function(){
  document.querySelector('.future-themes').scrollIntoView({ block: 'center' });
  await new Promise((r) => setTimeout(r, 700));
  const rows = [...document.querySelectorAll('.future-theme')].map((row) => {
    const p = row.querySelector('p').getBoundingClientRect();
    const h3 = row.querySelector('h3').getBoundingClientRect();
    return { pWidth: Math.round(p.width), aligned: Math.abs(p.left - h3.left) < 2 };
  });
  return { rows, allWide: rows.every((r) => r.pWidth > 200 && r.aligned) };
})()`);
check('7-future-paragraph', futureCheck.allWide, JSON.stringify(futureCheck));

// ---- kk/ru visual re-verify of defect 4/7 after full re-render ----
await setLang('ru');
const ruMedia = await ev(`(async function(){
  document.querySelector('[data-media-toolbar]').scrollIntoView({ block: 'center' });
  await new Promise((r) => setTimeout(r, 700));
  const present = () => [...document.querySelectorAll('[data-media-item]')].filter((c) => !c.hidden).length;
  const visible = () => [...document.querySelectorAll('[data-media-item]')].filter((c) => !c.hidden && c.classList.contains('is-visible')).length;
  return { present: present(), visible: visible(), countText: document.querySelector('[data-media-count]').textContent };
})()`);
check('4b-media-ru-visible', ruMedia.present === 16 && ruMedia.visible === 16, JSON.stringify(ruMedia));
const ruFuture = await ev(`(function(){
  document.querySelector('.future-themes').scrollIntoView({ block: 'center' });
  return new Promise((r) => setTimeout(() => {
    const rows = [...document.querySelectorAll('.future-theme p')].map((p) => Math.round(p.getBoundingClientRect().width));
    r(rows.every((w) => w > 200));
  }, 500));
})()`);
check('7b-future-ru', ruFuture === true, `future paragraphs wide in ru: ${ruFuture}`);

console.log(out.lines.join('\n'));
console.log(`---\nPASS ${out.pass}, FAIL ${out.fail}`);
chrome.kill();
process.exit(out.fail ? 1 : 0);
