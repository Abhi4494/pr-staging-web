/* eslint-disable */
// @ts-nocheck
/**
 * RC6 interactions — verbatim port of the design's inline <script> (2026-11-25), wrapped as an init()
 * that returns a cleanup. Differences from the source: (1) document/window listeners go through on()
 * so they are removed on unmount; (2) the captcha is generic ([data-cap]) so the hero form, callback
 * form and popup each get their own static captcha; (3) the init is guarded per .rc6 root so React
 * StrictMode's double effect doesn't build the tabs / logo rows twice.
 * Original script: dummy/rc-redesign/script-original.js
 * DYNAMIC COPY (2026-11-25): forked from ../rc6-interactions.ts so the static /resource-center/v6 stays untouched. Adds: logos from data-clients, guards for sections the dynamic page may omit.
 */
export default function initRc6d() {
  const rootEl = document.querySelector('.rc6d');
  if (!rootEl || rootEl.dataset.rc6Init) return () => {};
  rootEl.dataset.rc6Init = '1';
  const AC = new AbortController();
  const on = (t, type, fn, o) => t.addEventListener(type, fn, { ...(typeof o === 'object' && o ? o : {}), signal: AC.signal });
  
  /* ============ CONFIG: connect your backend here ============ */
  const FORM_ENDPOINT = "";   // Formspree / Apps Script / Zapier / CRM webhook URL
  
  const yr = document.getElementById('yr'); if (yr) yr.textContent = String(new Date().getFullYear()); // #yr lived in the design's footer; the site footer is used now
  
  /* ============ STATIC CAPTCHA (every [data-cap] block: hero form, callback form, popup) ============ */
  function makeCaptcha(cap){
    const img = cap.querySelector('.cap-img'), inp = cap.querySelector('input'), ref = cap.querySelector('.cap-ref');
    let code = '';
    function fresh(){
      code = String(Math.floor(1000 + Math.random() * 9000));
      const cols = ['#1e3a8a','#059669','#7447d8','#dc2626'];
      let svg = '<svg xmlns="http://www.w3.org/2000/svg" width="112" height="40"><rect width="112" height="40" fill="#f1f5f9"/>';
      for (let i = 0; i < 4; i++) svg += '<line x1="' + (Math.random()*112|0) + '" y1="' + (Math.random()*40|0) + '" x2="' + (Math.random()*112|0) + '" y2="' + (Math.random()*40|0) + '" stroke="#94a3b8" stroke-width="1"/>';
      code.split('').forEach((c, i) => {
        svg += '<text x="' + (14 + i*24) + '" y="' + (26 + (Math.random()*8-4)) + '" font-size="22" font-weight="700" font-family="Arial,sans-serif" fill="' + cols[i % 4] + '" transform="rotate(' + (Math.random()*30-15|0) + ' ' + (14+i*24) + ' 22)">' + c + '</text>';
      });
      svg += '</svg>';
      img.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
      inp.value = '';
    }
    ref.addEventListener('click', fresh);
    cap.__new = fresh; cap.__code = () => code;
    fresh();
  }
  document.querySelectorAll('[data-cap]').forEach(makeCaptcha);
  
  
  /* ============ CLIENT LOGOS (2 auto-scrolling rows) ============
     Each logo tries: 1) site image optimizer  2) direct image URL  3) company name as text.
     For guaranteed logos, download the images into a /logos folder and set LOCAL_DIR = 'logos/'
     (file names must match the 2nd value below). */
  (function(){
    const LOCAL_DIR = '';   // e.g. 'logos/'
    const BASE = 'https://adminportal-new.procurementresource.com/uploaded-files/client/';
    let clients = [
      ['ITC','imageurl-1772714195786-46400073-itc.webp'],
      ['Nestlé','imageurl-1772714178418-833224923-NestlÃ©.webp'],
      ['GMR','imageurl-1772714126961-224554219-gmr.webp'],
      ['Shell','ImageUrl-1768198848555-782566071-shell.webp'],
      ['Veolia','ImageUrl-1767689734723-808769960-Veolia.webp'],
      ['UPM-Kymmene','ImageUrl-1767689722584-14551431-UPM-Kymmene-Oyj-Technology.webp'],
      ['Syngenta','ImageUrl-1767689709161-957900573-Syngenta.webp'],
      ['Sulzer','ImageUrl-1768198866374-215517815-suzler.webp'],
      ['SPIC','ImageUrl-1768198884364-440939576-image 429.webp'],
      ['SK enmove','ImageUrl-1767689655219-683653307-SK-ENMOVE.webp'],
      ['SES Water','ImageUrl-1767689623278-826216687-SES-Water.webp'],
      ['Roche','ImageUrl-1767689565518-401024168-Roche-Products-Limited.webp'],
      ['Rio Tinto','ImageUrl-1767689550358-489983426-RioTinto.webp'],
      ['Perfetti Van Melle','ImageUrl-1767689532728-179436172-Perfetti-Van.webp'],
      ['Marinochem','ImageUrl-1767689517681-304905306-Marinochem.webp'],
      ['Mada Gypsum','ImageUrl-1767689498460-642112555-Mada-Gypsum.webp'],
      ['Kingfisher','ImageUrl-1767689481621-153482846-Kingfisher.webp'],
      ['Kennametal','ImageUrl-1767689463451-917925528-Kennametal.webp'],
      ['Johns Hopkins','ImageUrl-1767689445864-412062675-Johns-Hopkins.webp'],
      ['Honda','ImageUrl-1767689414517-571133514-Honda.webp'],
      ['Hitachi Energy','ImageUrl-1767689396643-215439689-Hitachi-Energy.webp'],
      ['Hindustan Unilever','imageurl-1772714338162-948645005-Unilever.webp'],
      ['ANSA McAL','ImageUrl-1767689200737-646502758-ANSA-MCAL.webp'],
      ['Ashirvad Pipes','ImageUrl-1767689214806-680070910-ASHIRVAD PIPES.webp'],
      ['Bannerman Energy','ImageUrl-1767689232405-982731408-Bannerman-Energy.webp'],
      ['BASF','ImageUrl-1767689251316-209145854-BASF-SE.webp'],
      ['Dhunseri Ventures','ImageUrl-1767689274143-582497917-Dhunseri-Ventures.webp'],
      ['Duksan','ImageUrl-1767689294138-664204738-DUKSAN.webp'],
      ['Glenmark','ImageUrl-1767689311822-614514288-Glenmark.webp'],
      ['Groupe Atlantic','ImageUrl-1767689330366-5146373-Groupe-Atlantic.webp'],
      ['Hanil Industrial Chemical','ImageUrl-1767689361569-36240891-Hanil-Industrial-Chemical.webp']
    ];
    function tile([name, file]){
      const d = document.createElement('div'); d.className = 'client';
      const img = new Image(); img.alt = name; img.loading = 'lazy'; img.referrerPolicy = 'no-referrer';
      const sources = [];
      const abs = /^https?:/i.test(file);   // dynamic page passes absolute URLs from the API
      if (LOCAL_DIR) sources.push(LOCAL_DIR + file);
      sources.push('https://www.procurementresource.com/_next/image?url=' + encodeURIComponent(abs ? file : BASE + file) + '&w=384&q=75');
      sources.push(abs ? file : BASE + file);
      let i = 0;
      img.onerror = () => {
        if (++i < sources.length) { img.src = sources[i]; }
        else { const s = document.createElement('span'); s.textContent = name; img.replaceWith(s); }
      };
      img.src = sources[0];
      d.appendChild(img); return d;
    }
    /* dynamic page: logos come from the API as JSON on the section (data-clients = [[name, absoluteUrl], ...]) */
    if (!document.getElementById('row1')) return;                 // logo rows not rendered
    try { const j = document.getElementById('clients')?.dataset.clients; if (j) clients = JSON.parse(j); } catch (e) {}
    const half = Math.ceil(clients.length / 2);
    [['row1', clients.slice(0, half)], ['row2', clients.slice(half)]].forEach(([id, list]) => {
      const track = document.getElementById(id);
      list.forEach(c => track.appendChild(tile(c)));
      list.forEach(c => track.appendChild(tile(c)));       // duplicate for seamless loop
    });
  })();
  
  /* ============ TESTIMONIAL SLIDER ============ */
  (function(){
    if (!document.getElementById('tslider')) return;              // slider not rendered (no testimonials)
    const slides = [...document.querySelectorAll('#tslider .tslide')];
    if (!slides.length) return;
    const dots = document.getElementById('tdots');
    let cur = 0, timer;
    slides.forEach((_, i) => { const d = document.createElement('i'); d.onclick = () => go(i, true); dots.appendChild(d); });
    function go(n, user){
      cur = (n + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('on', i === cur));
      [...dots.children].forEach((d, i) => d.classList.toggle('on', i === cur));
      if (user) restart();
    }
    function restart(){ clearInterval(timer); timer = setInterval(() => go(cur + 1), 7000); }
    document.getElementById('tprev').onclick = () => go(cur - 1, true);
    document.getElementById('tnext').onclick = () => go(cur + 1, true);
    const box = document.getElementById('tslider');
    box.addEventListener('mouseenter', () => clearInterval(timer));
    box.addEventListener('mouseleave', restart);
    go(0); restart(); AC.signal.addEventListener('abort', () => clearInterval(timer));
  })();
  
  /* ============ PRICE SNAPSHOT: price index chart ============
     Built from the table #idx-data (column 1 = month, column 2 = index value, oldest first). The latest figure and the change chip
     come from the last two rows. Without JS the table stays available to screen readers and search engines. */
  (function(){
    const host = document.getElementById('idx-chart'), tbl = document.getElementById('idx-data'), stats = document.getElementById('idx-stats');
    if (!host || !tbl) return;
    let rows = [...tbl.querySelectorAll('tbody tr')].map(r => ({ label: r.children[0].textContent.trim(), v: parseFloat(r.children[1].textContent.replace(/,/g,'')) }))
      .filter(r => r.label && Number.isFinite(r.v));
    if (rows.length < 2) return;
    rows.forEach(r => { r.t = Date.parse('1 ' + r.label); });
    if (rows.every(r => Number.isFinite(r.t))) rows.sort((a,b) => a.t - b.t); else rows.forEach((r,i) => { r.t = i; });
    const n = rows.length, last = rows[n-1], prev = rows[n-2];
    const mEl = document.getElementById('idx-month');
    if (mEl && last.t > 1e9) mEl.textContent = new Date(last.t).toLocaleString('en-US', { month: 'long', year: 'numeric' });
    const f1 = v => v.toFixed(1), fx = v => v.toFixed(1);
    const chg = (last.v - prev.v) / prev.v * 100;
    if (stats) stats.innerHTML = '<div class="idx-now"><small>Latest · ' + last.label + '</small><b>' + f1(last.v) + '</b></div>' +
      '<span class="idx-chg' + (chg < 0 ? ' down' : '') + '">' + (chg < 0 ? '▼ ' : '▲ ') + Math.abs(chg).toFixed(1) + '% vs ' + prev.label + '</span>';
  
    /* smooth curve that never overshoots the data (monotone cubic) */
    const curve = p => {
      const k = p.length, dx = [], m = [], t = [];
      for (let i = 0; i < k - 1; i++) { dx[i] = p[i+1].x - p[i].x; m[i] = (p[i+1].y - p[i].y) / dx[i]; }
      t[0] = m[0]; t[k-1] = m[k-2];
      for (let i = 1; i < k - 1; i++) t[i] = m[i-1] * m[i] <= 0 ? 0 : (m[i-1] + m[i]) / 2;
      for (let i = 0; i < k - 1; i++) {
        if (m[i] === 0) { t[i] = t[i+1] = 0; continue; }
        const a = t[i] / m[i], b = t[i+1] / m[i], q = a*a + b*b;
        if (q > 9) { const c = 3 / Math.sqrt(q); t[i] = c * a * m[i]; t[i+1] = c * b * m[i]; }
      }
      let d = 'M' + p[0].x.toFixed(1) + ',' + p[0].y.toFixed(1);
      for (let i = 0; i < k - 1; i++) {
        const h = dx[i] / 3;
        d += ' C' + (p[i].x + h).toFixed(1) + ',' + (p[i].y + t[i] * h).toFixed(1) + ' ' + (p[i+1].x - h).toFixed(1) + ',' + (p[i+1].y - t[i+1] * h).toFixed(1) + ' ' + p[i+1].x.toFixed(1) + ',' + p[i+1].y.toFixed(1);
      }
      return d;
    };
    const niceStep = r => { const e = Math.pow(10, Math.floor(Math.log10(r))), f = r / e; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * e; };
  
    let tip = host.querySelector('.idx-tip');
    if (!tip) { tip = document.createElement('div'); tip.className = 'idx-tip'; tip.setAttribute('aria-hidden', 'true'); host.appendChild(tip); }
    let animated = false;
  
    function draw(){
      const W = Math.max(280, Math.round(host.clientWidth)), H = W < 520 ? 250 : W < 860 ? 300 : 340;
      const mL = 44, mR = W < 520 ? 22 : 34, mT = 40, mB = 34, iw = W - mL - mR, ih = H - mT - mB;
      const vals = rows.map(r => r.v), mn = Math.min(...vals), mx = Math.max(...vals);
      const step = niceStep(Math.max((mx - mn) * 1.3, 4) / 5);
      let lo = Math.floor((mn - step * 0.25) / step) * step, hi = Math.ceil((mx + step * 0.3) / step) * step;
      if (hi - lo < step * 3) hi = lo + step * 3;
      const t0 = rows[0].t, t1 = last.t;
      const X = t => mL + (t - t0) / (t1 - t0) * iw, Y = v => mT + (1 - (v - lo) / (hi - lo)) * ih;
      const pts = rows.map(r => ({ x: X(r.t), y: Y(r.v), r }));
      const line = curve(pts);
      let g = '', ticks = '';
      for (let v = lo; v <= hi + 1e-9; v += step) {
        g += '<line x1="' + mL + '" x2="' + (W - mR) + '" y1="' + Y(v).toFixed(1) + '" y2="' + Y(v).toFixed(1) + '"/>';
        ticks += '<text class="idx-lbl" x="' + (mL - 10) + '" y="' + (Y(v) + 4).toFixed(1) + '" text-anchor="end">' + (step < 1 ? v.toFixed(1) : Math.round(v)) + '</text>';
      }
      /* x labels: each January (or every point when the series is short); the last label is added when there is room */
      let xl = '';
      const dated = rows.every(r => Number.isFinite(Date.parse('1 ' + r.label)));
      let lastX = -99;
      rows.forEach((r, i) => {
        const jan = dated && new Date(r.t).getMonth() === 0;
        const show = dated ? (jan || i === 0) : (n <= 8 || i % Math.ceil(n / 8) === 0);
        if (!show) return;
        const p = pts[i], lbl = dated ? String(new Date(r.t).getFullYear()) : r.label;
        if (p.x - lastX < 38) return;
        lastX = p.x;
        xl += '<text class="idx-lbl" x="' + p.x.toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle">' + lbl + '</text>';
      });
      const bY = Y(100), showBase = 100 > lo && 100 < hi;
      const lp = pts[n-1], bub = f1(last.v);
      const bx = Math.min(lp.x, W - 30);
      let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Line chart of the price index from ' + rows[0].label + ' (' + f1(rows[0].v) + ') to ' + last.label + ' (' + f1(last.v) + ')">' +
        '<defs><linearGradient id="idx-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7447d8" stop-opacity=".34"/><stop offset="1" stop-color="#7447d8" stop-opacity=".02"/></linearGradient></defs>' +
        '<g class="idx-grid">' + g + '</g>' + ticks +
        (showBase ? '<line class="idx-base" x1="' + mL + '" x2="' + (W - mR) + '" y1="' + bY.toFixed(1) + '" y2="' + bY.toFixed(1) + '"/><text class="idx-lbl" x="' + (W - mR - 4) + '" y="' + (bY - 7).toFixed(1) + '" text-anchor="end" style="fill:#7447d8;font-weight:600">Base 100</text>' : '') +
        '<path class="idx-area" d="' + line + ' L' + lp.x.toFixed(1) + ',' + (mT + ih) + ' L' + pts[0].x.toFixed(1) + ',' + (mT + ih) + ' Z"/>' +
        '<path class="idx-line" d="' + line + '"/>' +
        '<g class="idx-pts">' + pts.map((p, i) => i === n - 1 ? '' : '<circle class="idx-pt" cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="3.6"/>').join('') +
          '<circle class="idx-pulse" cx="' + lp.x.toFixed(1) + '" cy="' + lp.y.toFixed(1) + '" r="9"/><circle cx="' + lp.x.toFixed(1) + '" cy="' + lp.y.toFixed(1) + '" r="6.5" fill="#7447d8" stroke="#fff" stroke-width="2.6"/>' +
          '<g class="idx-bub"><rect x="' + (bx - 26).toFixed(1) + '" y="' + (lp.y - 38).toFixed(1) + '" width="52" height="25" rx="8" fill="#0b0720"/><path d="M' + (bx - 5).toFixed(1) + ',' + (lp.y - 13).toFixed(1) + ' l5,6 l5,-6z" fill="#0b0720"/>' +
          '<text x="' + bx.toFixed(1) + '" y="' + (lp.y - 21).toFixed(1) + '" text-anchor="middle" style="font:700 13px Inter,sans-serif;fill:#fff">' + bub + '</text></g></g>' +
        xl + '<line class="idx-cross" y1="' + mT + '" y2="' + (mT + ih) + '"/><circle class="idx-hov" r="6" fill="#fff" stroke="#7447d8" stroke-width="3" opacity="0"/>' +
        '<rect class="idx-hit" x="' + mL + '" y="' + mT + '" width="' + iw + '" height="' + ih + '" fill="transparent"/></svg>';
      host.querySelectorAll('svg').forEach(el => el.remove());
      host.insertAdjacentHTML('afterbegin', svg);
      const el = host.querySelector('svg'), pathEl = el.querySelector('.idx-line');
      if (!animated && !matchMedia('(prefers-reduced-motion:reduce)').matches && 'IntersectionObserver' in window) {
        animated = true;
        const len = Math.ceil(pathEl.getTotalLength());
        host.style.setProperty('--len', len);
        host.classList.add('idx-anim');
        const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { requestAnimationFrame(() => host.classList.add('idx-go')); io.disconnect(); } }, { threshold: .25 });
        io.observe(host);
      } else if (animated) { host.style.setProperty('--len', Math.ceil(pathEl.getTotalLength())); }
  
      /* hover / touch: crosshair, marker and a tooltip for the nearest point */
      const cross = el.querySelector('.idx-cross'), hov = el.querySelector('.idx-hov'), bubG = el.querySelector('.idx-bub'), hit = el.querySelector('.idx-hit');
      const move = ev => {
        const rc = el.getBoundingClientRect(), sc = W / rc.width, px = (ev.clientX - rc.left) * sc;
        let bi = 0, bd = 1e9; pts.forEach((p, i) => { const d = Math.abs(p.x - px); if (d < bd) { bd = d; bi = i; } });
        const p = pts[bi], r = rows[bi], pc = r.v - 100;
        cross.setAttribute('x1', p.x); cross.setAttribute('x2', p.x); cross.style.opacity = 1;
        hov.setAttribute('cx', p.x); hov.setAttribute('cy', p.y); hov.setAttribute('opacity', 1);
        bubG.style.opacity = 0;
        tip.innerHTML = r.label + '<b>' + f1(r.v) + '</b><em>' + (pc >= 0 ? '+' : '') + pc.toFixed(1) + '% vs base</em>';
        tip.style.left = Math.min(Math.max(p.x / sc, 56), rc.width - 56) + 'px';
        tip.style.top = (p.y / sc) + 'px';
        tip.classList.add('on');
      };
      const out = () => { cross.style.opacity = 0; hov.setAttribute('opacity', 0); bubG.style.opacity = 1; tip.classList.remove('on'); };
      hit.addEventListener('pointermove', move); hit.addEventListener('pointerdown', move);
      hit.addEventListener('pointerleave', out); hit.addEventListener('pointercancel', out);
    }
    draw();
    let w0 = host.clientWidth;
    /* redraw on width change only, one frame later: drawing changes the host height, and doing that inside the observer callback raises the "ResizeObserver loop" error */
    let raf = 0;
    const redraw = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { if (Math.abs(host.clientWidth - w0) > 1) { w0 = host.clientWidth; draw(); } }); };
    if ('ResizeObserver' in window) new ResizeObserver(redraw).observe(host);
    else on(window, 'resize', redraw);
  })();
  
  /* ============ QUARTER TABS (earlier quarters) ============
     Tabs are built from the .qpanel blocks: data-q = tab label, data-date = sort order (newest first).
     Without JS every quarter stays visible (good for SEO / accessibility). */
  (function(){
    const box = document.getElementById('qh');
    if (!box) return;
    const tabs  = document.getElementById('q-tabs');
    const wrap  = document.getElementById('q-panels');
    const panels = [...wrap.querySelectorAll('.qpanel')];
    if (!panels.length) { box.hidden = true; return; }
    panels.sort((a,b) => new Date(b.dataset.date) - new Date(a.dataset.date));
    panels.forEach(p => wrap.appendChild(p));
    const btns = panels.map((p,i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'q-tab'; b.id = 'q-tab-' + i; b.textContent = p.dataset.q;
      b.setAttribute('role','tab'); b.setAttribute('aria-controls','q-panel-' + i);
      p.id = 'q-panel-' + i; p.setAttribute('role','tabpanel'); p.setAttribute('aria-labelledby', b.id);
      b.addEventListener('click', () => { show(i); reveal(i); });
      b.addEventListener('keydown', e => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + panels.length) % panels.length;
        show(n); btns[n].focus(); reveal(n);
      });
      tabs.appendChild(b); return b;
    });
    /* keep the chosen tab fully visible inside the strip (scrolls the strip only, never the page) */
    function reveal(n){
      const b = btns[n], pad = 40, tr = tabs.getBoundingClientRect(), br = b.getBoundingClientRect();
      const L = br.left - tr.left + tabs.scrollLeft, R = L + br.width;
      if (L < tabs.scrollLeft + pad) tabs.scrollTo({left: Math.max(0, L - pad), behavior: 'smooth'});
      else if (R > tabs.scrollLeft + tabs.clientWidth - pad) tabs.scrollTo({left: R - tabs.clientWidth + pad, behavior: 'smooth'});
    }
    /* arrow buttons: the strip shows as many tabs as fit, the arrows slide to the older / newer quarters */
    const nav = document.createElement('div'); nav.className = 'q-nav';
    tabs.parentNode.insertBefore(nav, tabs); nav.appendChild(tabs);
    const arrows = document.createElement('div'); arrows.className = 'q-arrows';
    const mkArrow = (label, txt) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'q-arrow'; b.setAttribute('aria-label', label); b.textContent = txt; return b; };
    const prev = mkArrow('Show newer quarters', '\u2039'), next = mkArrow('Show older quarters', '\u203A');
    arrows.append(prev, next); nav.appendChild(arrows);
    const upd = () => {
      const max = tabs.scrollWidth - tabs.clientWidth, l = tabs.scrollLeft;
      arrows.hidden = max <= 2;
      prev.disabled = l <= 2; next.disabled = l >= max - 2;
      nav.classList.toggle('more-l', l > 2); nav.classList.toggle('more-r', l < max - 2);
    };
    const step = d => tabs.scrollBy({left: d * Math.max(120, tabs.clientWidth * 0.8), behavior: 'smooth'});
    prev.addEventListener('click', () => step(-1)); next.addEventListener('click', () => step(1));
    tabs.addEventListener('scroll', upd, {passive: true});
    on(window, 'resize', upd); on(window, 'load', upd);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(upd);
    upd();
    /* 2026-11-30: <=1020px the TOC becomes a sticky horizontal bar; the sticky quarter strip must park UNDER it, not behind it.
       Offset = the bar's sticky `top` + its rendered height (measured, so font/padding changes can't drift). Desktop: the TOC is a side column, so top stays 0. */
    const toc = document.querySelector('.rc6d .toc');
    const dock = () => {
      if (!toc || !window.matchMedia('(max-width: 1020px)').matches) { nav.style.top = ''; return; }
      nav.style.top = (parseFloat(getComputedStyle(toc).top) || 0) + toc.offsetHeight + 'px';
    };
    on(window, 'resize', dock); on(window, 'load', dock);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(dock);
    dock();
    function show(n){
      btns.forEach((b,i) => { b.setAttribute('aria-selected', String(i === n)); b.tabIndex = i === n ? 0 : -1; });
      panels.forEach((p,i) => { p.hidden = i !== n; });
    }
    show(0);
  })();
  
  /* ============ REGIONAL COVERAGE: region tabs (static list stays as the no-JS fallback) ============ */
  (function(){
    var box=document.getElementById('regional-coverage');
    if(!box) return;
    var panels=[].slice.call(box.querySelectorAll('.rc-region'));
    if(!panels.length) return;
    var wrap=box.querySelector('.rc-panels');
    var rail=document.createElement('div');
    rail.className='rc-rail';
    rail.setAttribute('role','tablist');
    rail.setAttribute('aria-label','Regions covered');
    var tabs=[];
    panels.forEach(function(p,i){
      var h=p.querySelector('h5'), name=h.textContent.trim();
      var n=p.querySelectorAll('li').length;
      var tid='rc-tab-'+i, pid='rc-panel-'+i;
      var chip=document.createElement('span');
      chip.className='rc-n';
      chip.textContent=n+(n===1?' country':' countries');
      h.appendChild(chip);
      p.id=pid; p.setAttribute('role','tabpanel'); p.setAttribute('aria-labelledby',tid);
      var b=document.createElement('button');
      b.type='button'; b.id=tid; b.className='rc-tab';
      b.setAttribute('role','tab'); b.setAttribute('aria-controls',pid);
      b.innerHTML='<span></span><b>'+n+'</b>';
      b.firstChild.textContent=name;
      b.addEventListener('click',function(){show(i,false);});
      b.addEventListener('keydown',function(e){
        var k=e.key, j=-1;
        if(k==='ArrowDown'||k==='ArrowRight') j=(i+1)%tabs.length;
        else if(k==='ArrowUp'||k==='ArrowLeft') j=(i-1+tabs.length)%tabs.length;
        else if(k==='Home') j=0;
        else if(k==='End') j=tabs.length-1;
        if(j>-1){e.preventDefault();show(j,true);}
      });
      tabs.push(b); rail.appendChild(b);
    });
    function show(n,focus){
      tabs.forEach(function(t,i){
        var on=i===n;
        t.setAttribute('aria-selected',on?'true':'false');
        t.tabIndex=on?0:-1;
        panels[i].classList.toggle('on',on);
      });
      if(focus){tabs[n].focus();}
      if(rail.scrollWidth>rail.clientWidth){
        var t=tabs[n];
        rail.scrollTo?rail.scrollTo({left:t.offsetLeft-12,behavior:'smooth'}):(rail.scrollLeft=t.offsetLeft-12);
      }
    }
    box.insertBefore(rail,wrap);
    box.classList.add('rc-js');
    show(0,false);
  })();
  
  /* ============ FOOTER NEWSLETTER ============ */
  (function(){
    var f=document.getElementById('newsletter-form');
    if(!f) return;
    var inp=f.querySelector('input'), msg=f.querySelector('.nl-msg');
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var ok=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim());
      msg.textContent=ok?'Thank you. You are subscribed.':'Please enter a valid email address.';
      msg.className='nl-msg '+(ok?'ok':'err');
      if(ok) f.reset();
    });
  })();
  
  /* ============ HEADER MENU (hover and keyboard on desktop, click to open on touch, drawer with burger on narrow screens) ============ */
  (function(){
    const hdr = document.querySelector('header');
    const items = [...document.querySelectorAll('.has-dd')];
    const burger = document.getElementById('nav-burger');
    const hoverable = window.matchMedia('(hover:hover)');
    const wide = window.matchMedia('(min-width:1241px)');
    if (!hdr || !burger) return; // site header (PublicChrome) is used now: the design's own nav is not on the page
    const setX = (i, v) => i.querySelector('.dd-btn').setAttribute('aria-expanded', v ? 'true' : 'false');
    const closeAll = except => items.forEach(i => { if (i !== except) { i.classList.remove('open'); setX(i, false); } });
    /* keep each panel inside the viewport and point the little arrow at its button */
    const place = () => items.forEach(i => {
      const dd = i.querySelector('.dd'), btn = i.querySelector('.dd-btn');
      dd.style.removeProperty('--dd-x'); dd.style.removeProperty('--caret-x');
      if (!wide.matches) return;
      const li = i.getBoundingClientRect(), w = dd.offsetWidth, vw = document.documentElement.clientWidth;
      let x = Math.min(0, vw - 16 - (li.left + w));
      x = Math.max(x, 16 - li.left);
      dd.style.setProperty('--dd-x', x + 'px');
      dd.style.setProperty('--caret-x', (btn.offsetWidth / 2 - x - 6) + 'px');
    });
    place();
    on(window, 'resize', place);
    on(window, 'load', place);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  
    items.forEach(i => {
      const b = i.querySelector('.dd-btn');
      b.addEventListener('click', e => {
        e.stopPropagation();
        if (i.classList.contains('open')) { i.classList.remove('open'); i.classList.add('shut'); setX(i, false); }
        else { closeAll(i); i.classList.remove('shut'); i.classList.add('open'); setX(i, true); }
      });
      i.addEventListener('mouseenter', () => { if (wide.matches && hoverable.matches) { closeAll(i); i.classList.remove('shut'); setX(i, true); } });
      i.addEventListener('mouseleave', () => { i.classList.remove('shut'); if (!i.classList.contains('open')) setX(i, false); });
      i.addEventListener('keydown', e => {
        if (e.key === 'ArrowDown' && e.target === b) { e.preventDefault(); closeAll(i); i.classList.add('open'); setX(i, true); const a = i.querySelector('.dd a'); if (a) a.focus(); }
      });
    });
    on(document, 'click', e => { if (!e.target.closest('.has-dd')) closeAll(); });
    on(document, 'keydown', e => {
      if (e.key !== 'Escape') return;
      const openItem = items.find(i => i.classList.contains('open') || i.contains(document.activeElement));
      closeAll();
      if (openItem) { openItem.classList.add('shut'); const b = openItem.querySelector('.dd-btn'); if (document.activeElement && openItem.contains(document.activeElement)) b.focus(); }
      if (hdr.classList.contains('menu-open')) { hdr.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Open menu'); }
    });
    /* burger (narrow screens) */
    const setMenu = on => { hdr.classList.toggle('menu-open', on); burger.setAttribute('aria-expanded', on ? 'true' : 'false'); burger.setAttribute('aria-label', on ? 'Close menu' : 'Open menu'); if (!on) closeAll(); };
    burger.addEventListener('click', e => { e.stopPropagation(); setMenu(!hdr.classList.contains('menu-open')); });
    on(document, 'click', e => { if (hdr.classList.contains('menu-open') && !e.target.closest('header')) setMenu(false); });
    wide.addEventListener ? wide.addEventListener('change', () => { setMenu(false); place(); }) : wide.addListener(() => { setMenu(false); place(); });
  })();
  
  /* ============ SIDEBAR SCROLL-SPY ============ */
  (function(){
    const links = [...document.querySelectorAll('#toc-list a')];
    const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
    const sections = [...map.keys()].map(id => document.getElementById(id)).filter(Boolean);
    const toc = document.querySelector('.toc');
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          links.forEach(l => l.classList.remove('active'));
          const a = map.get(e.target.id); a.classList.add('active');
          if (window.innerWidth <= 1020) {
            a.scrollIntoView({inline:'center', block:'nearest'});
          } else {
            toc.scrollTo({top: a.offsetTop - toc.clientHeight / 2, behavior: 'smooth'});
          }
        }
      });
    }, {rootMargin:'-20% 0px -70% 0px'});
    sections.forEach(s => io.observe(s));
  })();
  
  /* ============ WHY PR: stat counters (count up once when scrolled into view; static text is the no-JS / reduced-motion fallback) ============ */
  (function(){
    const nums = [...document.querySelectorAll('#why .stat b')];
    if (!nums.length) return;
    const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return;
    const run = (el) => {
      const m = (el.textContent || '').trim().match(/^([^\d]*)([\d,]+)(.*)$/);
      if (!m) return;
      const end = parseInt(m[2].replace(/,/g, ''), 10), pre = m[1], suf = m[3], dur = 1600, t0 = performance.now();
      const fmt = (v) => (m[2].includes(',') ? v.toLocaleString('en-US') : String(v));
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        el.textContent = pre + fmt(Math.round(end * e)) + suf;
        if (k < 1) requestAnimationFrame(tick);
      };
      el.textContent = pre + '0' + suf;
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); run(e.target); } });
    }, { threshold: .4 });
    nums.forEach((n) => io.observe(n));
  })();

  /* ============ POPUP FORM ============ */
  /* Old static popup logic, now DISABLED: the popup is the React component Rc6DPopup (FormProviderV2); it owns open/close + submit. Block kept below for reference. */
  (function(){
    return;
    const m = document.getElementById('modal');
    const form = m.querySelector('form');
    const box = m.querySelector('.modal-box');
    const popCap = m.querySelector('[data-cap]');
    function newCaptcha(){ popCap.__new(); }
  
  
    /* popup sub line = name of the button that opened it (data-btn overrides the visible label) */
    function btnName(t){
      const raw = t.dataset.btn || t.textContent || '';
      return raw.replace(/\s+/g, ' ').replace(/\s*[\u2192\u203A\u00BB>]+\s*$/, '').trim();
    }
  
    function open(t){
      box.querySelector('.form-wrap').style.display = '';
      box.querySelector('.success').style.display = 'none';
      form.reset();
      form.querySelectorAll('[style*="border-color"]').forEach(f => f.style.borderColor = '');
      const sb = document.getElementById('m-submit'); sb.disabled = false; sb.textContent = 'Send Request';
      const title = t.dataset.popupTitle || 'SAPDMA (Stearamidopropyl Dimethylamine) Price Trends';
      const btn = btnName(t);
      const sub = (btn && btn !== title) ? btn : (t.dataset.popupSub || 'Download Free Sample');
      document.getElementById('m-title').textContent = title;
      document.getElementById('m-sub').textContent = sub;
      form.elements.interest.value = (t.dataset.cta || 'popup') + ' | ' + title + ' | ' + (btn || sub);
      newCaptcha();
      m.classList.add('open'); document.body.classList.add('modal-open');
      setTimeout(() => form.elements.name.focus(), 50);
    }
    function close(){ m.classList.remove('open'); document.body.classList.remove('modal-open'); }
  
    on(document, 'click', e => {
      const t = e.target.closest('[data-open-popup]');
      if (!t) return;
      e.preventDefault(); open(t);
    });
    on(document, 'keydown', e => {
      if (e.key === 'Escape' && m.classList.contains('open')) close();
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-open-popup][role="button"],g[data-open-popup]')) { e.preventDefault(); open(e.target); }
    });
    m.addEventListener('click', e => { if (e.target === m) close(); });
    document.getElementById('m-close').addEventListener('click', close);
    document.getElementById('m-done').addEventListener('click', close);
    newCaptcha();
  })();
  
  /* ============ REQUIREMENT POPUP (opens after the hero form is submitted; optional) ============ */
  (function(){
    const m = document.getElementById('modal-req');
    const form = document.getElementById('req-form');
    const box = m.querySelector('.modal-box');
    const msg = document.getElementById('mr-msg');
    const send = document.getElementById('mr-send');
    let lead = null;
  
    function open(payload){
      lead = payload;
      box.querySelector('.form-wrap').style.display = '';
      box.querySelector('.success').style.display = 'none';
      form.reset(); send.disabled = false; send.textContent = 'Send';
      m.classList.add('open'); document.body.classList.add('modal-open');
      setTimeout(() => msg.focus(), 60);
    }
    function close(){ m.classList.remove('open'); document.body.classList.remove('modal-open'); }
    window.__openReq = open;
  
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const text = msg.value.trim();
      if (!text) { close(); return; }                       // nothing typed: same as Skip
      send.disabled = true; send.textContent = 'Sending…';
      /* BACKEND: second payload for the same lead. Match it to the first one with lead_ref (or email). */
      const payload = {
        lead_ref: lead.lead_ref, name: lead.name, email: lead.email, phone: lead.phone, company: lead.company,
        designation: lead.designation, interest: lead.interest, message: text,
        page_url: lead.page_url, utm_source: lead.utm_source, utm_medium: lead.utm_medium, utm_campaign: lead.utm_campaign, utm_term: lead.utm_term,
        form_id: 'hero_requirement', update_of: 'hero', submitted_at: new Date().toISOString()
      };
      try {
        if (FORM_ENDPOINT) {
          const r = await fetch(FORM_ENDPOINT, {method:'POST', headers:{'Content-Type':'application/json','Accept':'application/json'}, body: JSON.stringify(payload)});
          if (!r.ok) throw new Error('Request failed');
        } else {
          console.log('LEAD UPDATE (no endpoint set, test mode):', payload);
        }
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({event:'lead_requirement_added', form_id:'hero_requirement'});
        box.querySelector('.form-wrap').style.display = 'none';
        box.querySelector('.success').style.display = 'block';
      } catch (err) {
        send.disabled = false; send.textContent = 'Send';
        alert('Something went wrong. Please try again.');
      }
    });
    document.getElementById('mr-skip').addEventListener('click', close);
    document.getElementById('mr-close').addEventListener('click', close);
    document.getElementById('mr-done').addEventListener('click', close);
    m.addEventListener('click', e => { if (e.target === m) close(); });
    on(document, 'keydown', e => { if (e.key === 'Escape' && m.classList.contains('open')) close(); });
  })();
  
  /* ============ LEAD FORMS ============ */
  const params = new URLSearchParams(location.search);
  const tracking = {
    utm_source: params.get('utm_source') || '', utm_medium: params.get('utm_medium') || '',
    utm_campaign: params.get('utm_campaign') || '', utm_term: params.get('utm_term') || '',
    page_url: location.href, referrer: document.referrer || ''
  };
  
  /* ============ MULTI-SELECT (tick) DROPDOWN: hero form "I need" ============ */
  document.querySelectorAll('[data-ms]').forEach(ms => {
    const btn = ms.querySelector('.ms-btn'), val = ms.querySelector('.ms-val'), panel = ms.querySelector('.ms-panel');
    const all = ms.querySelector('[data-all]'), hidden = ms.querySelector('input[type=hidden]');
    const opts = [...ms.querySelectorAll('input[type=checkbox]:not([data-all])')], ph = val.dataset.ph;
    const setOpen = open => {
      ms.classList.toggle('open', open); btn.setAttribute('aria-expanded', open);
      if (open) {                                   // open upwards only when there is no room below
        ms.classList.remove('up');
        const r = btn.getBoundingClientRect(), below = innerHeight - r.bottom;
        if (below < panel.offsetHeight + 12 && r.top > below) ms.classList.add('up');
      }
    };
    const sync = () => {
      const on = opts.filter(o => o.checked);
      hidden.value = on.map(o => o.value).join(', ');
      all.checked = on.length === opts.length; all.indeterminate = on.length > 0 && on.length < opts.length;
      val.textContent = '';
      val.classList.toggle('ph', !on.length);
      if (!on.length) val.textContent = ph;
      else {
        const chip = (t, c) => { const e = document.createElement('span'); e.className = 'ms-chip' + (c ? ' ' + c : ''); e.textContent = t; val.appendChild(e); };
        if (on.length === opts.length) chip('All selected');
        else { chip(on[0].value); if (on.length > 1) chip('+' + (on.length - 1), 'more'); }
      }
    };
    btn.addEventListener('click', () => setOpen(!ms.classList.contains('open')));
    all.addEventListener('change', () => { opts.forEach(o => o.checked = all.checked); sync(); });
    opts.forEach(o => o.addEventListener('change', sync));
    on(document, 'click', e => { if (!ms.contains(e.target)) setOpen(false); });
    on(document, 'focusin', e => { if (!ms.contains(e.target)) setOpen(false); });
    ms.addEventListener('keydown', e => { if (e.key === 'Escape' && ms.classList.contains('open')) { setOpen(false); btn.focus(); } });
    sync();
  });
  
  document.querySelectorAll('.lead-form').forEach(form => {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      if (data.website) return;                                    // honeypot
  
      let ok = true, first = null;
      form.querySelectorAll('[required]').forEach(f => {
        const bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
        f.style.borderColor = bad ? '#e11d48' : '';
        if (bad) { ok = false; first = first || f; }
      });
      if (!ok) { first.focus(); return; }
      const capBox = form.querySelector('[data-cap]');
      if (capBox) {                                                // static (frontend-only) captcha, same as the live forms
        const cap = form.elements.captcha;
        if (cap.value.trim() !== capBox.__code()) { cap.style.borderColor = '#e11d48'; cap.focus(); capBox.__new(); return; }
        delete data.captcha;
      }
      if (form.dataset.form === 'popup') { data.phone = (data.phone_code || '') + ' ' + data.phone; delete data.phone_code; }
  
      const payload = {...data, ...tracking, form_id: form.dataset.form, lead_ref: 'L' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), submitted_at: new Date().toISOString()};
      const btn = form.querySelector('button[type=submit]');
      const lbl = btn.textContent; btn.disabled = true; btn.textContent = 'Sending…';
  
      try {
        if (FORM_ENDPOINT) {
          const r = await fetch(FORM_ENDPOINT, {method:'POST', headers:{'Content-Type':'application/json','Accept':'application/json'}, body: JSON.stringify(payload)});
          if (!r.ok) throw new Error('Request failed');
        } else {
          console.log('LEAD (no endpoint set, test mode):', payload);
        }
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({event:'generate_lead', form_id: form.dataset.form});
        const card = form.closest('.form-card');
        card.querySelector('.form-wrap').style.display = 'none';
        card.querySelector('.success').style.display = 'block';
        if (form.dataset.form === 'hero' && window.__openReq) setTimeout(() => window.__openReq(payload), 450);   // ask for the optional requirement
      } catch (err) {
        btn.disabled = false; btn.textContent = lbl;
        alert('Something went wrong. Please try again.');
      }
    });
  });
  
  // 2026-12-16 hero share links: canonical URL + page title go into each network's share link (hrefs in the markup are the no-script fallback)
  (function(){
    const c = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    const url = (c && c.href) || location.href.split('#')[0];
    const title = document.title || '';
    const u = encodeURIComponent(url), t = encodeURIComponent(title);
    const map: Record<string, string> = {
      facebook: 'https://www.facebook.com/sharer/sharer.php?u=' + u,
      linkedin: 'https://www.linkedin.com/sharing/share-offsite/?url=' + u,
      whatsapp: 'https://wa.me/?text=' + t + '%20' + u,
      x: 'https://x.com/intent/post?url=' + u + '&text=' + t,
      email: 'mailto:?subject=' + t + '&body=' + u
    };
    document.querySelectorAll('[data-share]').forEach(a => { const h = map[a.getAttribute('data-share') || '']; if (h) a.setAttribute('href', h); });
  })();

  document.querySelectorAll('[data-cta]').forEach(el => el.addEventListener('click', () => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({event:'cta_click', cta_location: el.dataset.cta, cta_label: (el.dataset.btn || el.textContent || '').replace(/\s+/g,' ').replace(/\s*[\u2192\u203A\u00BB>]+\s*$/,'').trim()});
  }));
  
  return () => AC.abort();
}
