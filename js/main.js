/* =========================================================
   INAIA — interactions & animations
   ========================================================= */
(() => {
  'use strict';

  const $  = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- Logo (from Figma, colour follows the text colour) ---------- */
  const LOGO_PATHS = ["M5.36572 70.8822H0.615178C0.275425 70.8822 0 71.1576 0 71.4974V109.433C0 109.773 0.275425 110.049 0.615178 110.049H5.36572C5.70547 110.049 5.9809 109.773 5.9809 109.433V71.4974C5.9809 71.1576 5.70547 70.8822 5.36572 70.8822Z", "M107.944 70.8823H103.194C102.854 70.8823 102.579 71.1577 102.579 71.4974V109.433C102.579 109.773 102.854 110.049 103.194 110.049H107.944C108.284 110.049 108.56 109.773 108.56 109.433V71.4974C108.56 71.1577 108.284 70.8823 107.944 70.8823Z", "M91.1492 70.8823H87.2385C66.713 70.8823 59.8386 91.3443 59.8386 99.3318V109.433C59.8386 109.775 60.112 110.049 60.4538 110.049H65.2043C65.5461 110.049 65.8195 109.775 65.8195 109.433V99.3416C65.8195 99.117 66.005 98.9315 66.2296 98.9315H85.3734C85.598 98.9315 85.7835 99.117 85.7835 99.3416V109.433C85.7835 109.775 86.0569 110.049 86.3987 110.049H91.1492C91.491 110.049 91.7644 109.775 91.7644 109.433V71.4974C91.7644 71.1557 91.491 70.8823 91.1492 70.8823ZM85.7835 95.4064C85.7835 95.631 85.598 95.8165 85.3734 95.8165H66.5031C66.2589 95.8165 66.0685 95.6066 66.0929 95.3673C67.1182 85.6124 73.9731 75.9404 85.3148 74.3878C85.5589 74.3536 85.7786 74.5489 85.7786 74.7979V95.4113L85.7835 95.4064Z", "M123.847 70.8823H119.936C119.594 70.8823 119.321 71.1557 119.321 71.4974V109.433C119.321 109.775 119.594 110.049 119.936 110.049H124.686C125.028 110.049 125.301 109.775 125.301 109.433V99.3416C125.301 99.117 125.487 98.9315 125.712 98.9315H144.855C145.08 98.9315 145.265 99.117 145.265 99.3416V109.433C145.265 109.775 145.539 110.049 145.881 110.049H150.631C150.973 110.049 151.246 109.775 151.246 109.433V99.3318C151.246 91.3443 144.372 70.8823 123.847 70.8823ZM144.577 95.8165H125.707C125.482 95.8165 125.297 95.631 125.297 95.4064V74.793C125.297 74.544 125.516 74.3536 125.76 74.3829C137.102 75.9404 143.962 85.6075 144.982 95.3625C145.007 95.6017 144.816 95.8116 144.572 95.8116L144.577 95.8165Z", "M48.3892 70.8823H43.6387C43.2969 70.8823 43.0235 71.1557 43.0235 71.4974V81.5014C43.0235 81.6967 42.7696 81.7846 42.6524 81.6235C38.3511 75.7256 31.5939 70.8823 21.6046 70.8823H17.6938C17.352 70.8823 17.0786 71.1557 17.0786 71.4974V109.433C17.0786 109.775 17.352 110.049 17.6938 110.049H22.4443C22.7861 110.049 23.0595 109.775 23.0595 109.433V95.8165V74.793C23.0595 74.544 23.2792 74.3536 23.5233 74.3829C35.0408 75.9648 41.1633 85.0021 42.7696 94.9474C42.8819 95.6554 43.0235 97.1836 43.0235 98.4823V109.433C43.0235 109.775 43.2969 110.049 43.6387 110.049H48.3892C48.731 110.049 49.0044 109.775 49.0044 109.433V71.4974C49.0044 71.1557 48.731 70.8823 48.3892 70.8823Z", "M75.6238 0C65.2097 0 56.7339 9.14955 56.7339 20.3985V36.979C56.7339 48.228 65.2097 57.3776 75.6238 57.3776C86.0378 57.3776 94.5136 48.228 94.5136 36.979V20.3985C94.5136 9.14955 86.0378 0 75.6238 0ZM93.254 36.7935C93.254 46.4557 85.4227 54.287 75.7605 54.287H75.4822C65.82 54.287 57.9887 46.4557 57.9887 36.7935V20.5841C57.9887 10.9219 65.82 3.09054 75.4822 3.09054H75.7605C85.4227 3.09054 93.254 10.9219 93.254 20.5841V36.7935Z", "M81.6969 30.7052C82.0142 30.5538 82.1167 30.4415 82.1167 30.1584C82.1167 29.8752 82.0142 29.7629 81.6969 29.6115C77.4492 27.4291 77.3515 22.9227 76.8389 19.007C76.3311 15.0914 76.0577 6.48864 76.0382 6.0834C76.0187 5.67817 75.6232 5.69282 75.6232 5.69282C75.6232 5.69282 75.2277 5.67817 75.2082 6.0834C75.1887 6.48864 74.9152 15.0963 74.4075 19.007C73.8997 22.9227 73.7972 27.4242 69.5495 29.6115C69.2322 29.7629 69.1296 29.8752 69.1296 30.1584C69.1296 30.4415 69.2322 30.5538 69.5495 30.7052C73.7972 32.8876 73.8948 37.2036 73.8948 41.3097V52.3926C74.4612 52.4561 75.0373 52.4903 75.6232 52.4903C76.2091 52.4903 76.7803 52.4561 77.3515 52.3926V41.3097C77.3515 37.2085 77.4541 32.8925 81.6969 30.7052Z", "M90.7098 39.2641C91.0271 39.1127 91.1297 39.0004 91.1297 38.7173C91.1297 38.4341 91.0271 38.3218 90.7098 38.1704C86.4621 35.988 86.3645 31.4816 85.8518 27.5659C85.3441 23.6503 85.0707 15.0475 85.0511 14.6423C85.0316 14.2371 84.6361 14.2517 84.6361 14.2517C84.6361 14.2517 84.2407 14.2371 84.2211 14.6423C84.2016 15.0475 83.9282 23.6552 83.4204 27.5659C82.9126 31.4816 82.8101 35.9831 78.5625 38.1704C78.2451 38.3218 78.1426 38.4341 78.1426 38.7173C78.1426 39.0004 78.2451 39.1127 78.5625 39.2641C82.8101 41.4465 82.9078 45.7625 82.9078 49.8686V50.6986C84.1723 50.0395 85.3392 49.2143 86.3742 48.2525C86.4572 44.6737 87.0187 41.1633 90.7049 39.269L90.7098 39.2641Z", "M72.6839 39.2641C73.0013 39.1127 73.1038 39.0004 73.1038 38.7172C73.1038 38.4341 73.0013 38.3218 72.6839 38.1704C68.4362 35.988 68.3386 31.4816 67.826 27.5659C67.3133 23.6503 67.0448 15.0475 67.0252 14.6423C67.0057 14.2371 66.6102 14.2517 66.6102 14.2517C66.6102 14.2517 66.2148 14.2371 66.1952 14.6423C66.1757 15.0475 65.9023 23.6551 65.3945 27.5659C64.8868 31.4816 64.7842 35.9831 60.5366 38.1704C60.2192 38.3218 60.1167 38.4341 60.1167 38.7172C60.1167 39.0004 60.2192 39.1127 60.5366 39.2641C64.2277 41.1633 64.7842 44.6688 64.8672 48.2476C65.9072 49.2094 67.0692 50.0346 68.3337 50.6937V49.8637C68.3337 45.7625 68.4363 41.4465 72.679 39.2592L72.6839 39.2641Z"];
  const logoSVG = `<svg viewBox="0 0 152 111" aria-hidden="true">${LOGO_PATHS.map(d => `<path d="${d}"/>`).join('')}</svg>`;
  const emblemSVG = `<svg viewBox="56 0 39.5 58" aria-hidden="true">${LOGO_PATHS.slice(5).map(d => `<path d="${d}"/>`).join('')}</svg>`;
  $$('[data-logo]').forEach(el => el.innerHTML = logoSVG);
  $$('[data-emblem]').forEach(el => el.innerHTML = emblemSVG);

  /* ---------- Nav: sticky shadow ---------- */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Nav: mobile burger ---------- */
  $('.nav__burger')?.addEventListener('click', () => nav.classList.toggle('is-open'));

  /* ---------- Nav: mega menus ---------- */
  function buildMega(el, data, linkFor) {
    const keys = Object.keys(data);
    el.innerHTML = `
      <div class="mega__panel">
        <p class="mega__title">${esc(el.dataset.title)}</p>
        <div class="mega__cols">
          <div><p class="mega__h">${esc(el.dataset.h1)}</p><ul class="mega__main">
            ${keys.map((k, i) => `<li><a href="${linkFor(k)}" data-key="${esc(k)}" class="${i === 0 ? 'is-active' : ''} ${k.includes('&') && k.length > 14 ? 'is-small' : ''}">${esc(k)}<span class="arrow" aria-hidden="true">→</span></a></li>`).join('')}
          </ul></div>
          <div class="mega__sub"><p class="mega__h">${esc(el.dataset.h2)}</p><ul class="mega__list"></ul></div>
        </div>
      </div>`;
    const sub = $('.mega__sub', el), list = $('.mega__list', el);
    const show = key => {
      $$('.mega__main a', el).forEach(a => a.classList.toggle('is-active', a.dataset.key === key));
      const items = data[key] || [];
      sub.classList.toggle('is-empty', items.length === 0);
      list.innerHTML = items.map((t, i) => `<li style="--i:${i}"><a href="products.html">${esc(t)}</a></li>`).join('');
      el.querySelector('.mega__main a.is-active .arrow').style.visibility = items.length ? '' : 'hidden';
    };
    $$('.mega__main a', el).forEach(a => {
      a.addEventListener('mouseenter', () => show(a.dataset.key));
      a.addEventListener('focus', () => show(a.dataset.key));
    });
    show(keys[0]);
  }
  const megaP = $('#mega-products'), megaC = $('#mega-collections');
  if (megaP) buildMega(megaP, PRODUCT_MENU, () => 'products.html');
  if (megaC) buildMega(megaC, COLLECTION_MENU, () => 'products.html');

  let closeTimer;
  const openMenu = name => {
    clearTimeout(closeTimer);
    $$('.has-menu').forEach(i => i.classList.toggle('is-open', i.dataset.menu === name));
    $$('.mega').forEach(m => m.classList.toggle('is-open', m.id === 'mega-' + name));
    const item = $(`.has-menu[data-menu="${name}"]`), menu = $('#mega-' + name);
    if (item && menu) menu.style.setProperty('--left', item.getBoundingClientRect().left + 'px');
  };
  const closeMenus = () => {
    closeTimer = setTimeout(() => {
      $$('.has-menu').forEach(i => i.classList.remove('is-open'));
      $$('.mega').forEach(m => m.classList.remove('is-open'));
    }, 160);
  };
  $$('.has-menu').forEach(item => {
    item.addEventListener('mouseenter', () => openMenu(item.dataset.menu));
    item.addEventListener('mouseleave', closeMenus);
    item.querySelector('a').addEventListener('focus', () => openMenu(item.dataset.menu));
  });
  $$('.mega').forEach(m => {
    m.addEventListener('mouseenter', () => clearTimeout(closeTimer));
    m.addEventListener('mouseleave', closeMenus);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenus(); });

  /* ---------- Scroll reveal ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  const observeReveals = () => $$('.reveal:not(.is-in)').forEach(el => io.observe(el));

  /* ---------- Page entrance (listing + product pages) ---------- */
  $$('.anim-in').forEach((el, i) => el.style.setProperty('--d', (i * 0.08) + 's'));
  requestAnimationFrame(() => document.body.classList.add('is-ready'));

  /* =========================================================
     HOME
     ========================================================= */
  const heroPlates = $('#heroPlates');
  if (heroPlates) {
    const hero = $('#hero');
    const sorted = [...HERO_PLATES].sort((a, b) => a.order - b.order);

    heroPlates.innerHTML = HERO_PLATES.map((p, idx) => {
      const info = COLLECTION_INFO[p.label] || {};
      const cardLeft = p.x + p.w / 2 > 1300;
      const step = sorted.indexOf(p);
      const photo = info.photo
        ? `<img src="${info.photo}" alt="" loading="lazy">`
        : `<img class="is-cutout" src="assets/plates/${p.img}.webp" alt="" loading="lazy">`;
      return `
      <div class="plate" style="--x:${p.x};--y:${p.y};--w:${p.w};--h:${p.h};--step:${step};--float:${(idx % 3) * 1.3}s">
        <div class="plate__par"><div class="plate__float">
          <a href="products.html" class="plate__img"><img src="assets/plates/${p.img}.webp" alt="${esc(p.label)} plate"></a>
          <p class="plate__label">${esc(p.label)}</p>
        </div></div>
        <div class="hotspot ${cardLeft ? 'is-left' : ''}">
          <button class="hotspot__dot" aria-label="About the ${esc(p.label)} collection"><span></span></button>
          <div class="info-card" role="tooltip">
            <div class="info-card__photo">${photo}</div>
            <div class="info-card__row"><p class="info-card__name">${esc(p.label)}<br>COLLECTION</p><p class="info-card__pieces">${esc(info.pieces || '')}</p></div>
            <p class="info-card__text">${esc(info.text || '')}</p>
            <a href="products.html" class="info-card__link">EXPLORE</a>
          </div>
        </div>
      </div>`;
    }).join('');

    // Entrance: 1) the title slides in, 2) when it has finished, the plates pop in one by one,
    // 3) the circles appear. Timings: TITLE_TIME and PLATE_GAP below.
    const TITLE_TIME = 1300;   // ms the title needs before the first plate pops
    const PLATE_GAP  = 0.28;   // s between two plates
    hero.style.setProperty('--gap', PLATE_GAP + 's');
    if (reduced) hero.classList.add('title-in', 'plates-in', 'is-done');
    else {
      requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('title-in')));
      const imgs = $$('.plate__img img', heroPlates);
      const ready = Promise.all(imgs.map(img => img.complete ? Promise.resolve() :
        new Promise(r => { img.addEventListener('load', r); img.addEventListener('error', r); })));
      const wait = ms => new Promise(r => setTimeout(r, ms));
      // wait for the title, and for the plate photos (max 4 s), then pop the plates
      Promise.all([wait(TITLE_TIME), Promise.race([ready, wait(4000)])]).then(() => {
        hero.classList.add('plates-in');
        setTimeout(() => hero.classList.add('is-done'), (sorted.length * PLATE_GAP + 1.6) * 1000);
      });
    }

    // Touch: tap a circle to open its card, tap elsewhere to close
    heroPlates.addEventListener('click', e => {
      const dot = e.target.closest('.hotspot__dot');
      $$('.hotspot.is-open', heroPlates).forEach(h => { if (!dot || h !== dot.parentElement) h.classList.remove('is-open'); });
      if (dot) dot.parentElement.classList.toggle('is-open');
    });

    // Cards
    const card = c => `
      <a href="products.html" class="col-card reveal">
        <span class="col-card__img"><img src="assets/photos/${c.img}.webp" alt="" loading="lazy"></span>
        <span class="col-card__name">${esc(c.name)}</span>
      </a>`;
    $('#specialGrid').innerHTML = SPECIAL.map(card).join('');
    $('#dontMissGrid').innerHTML = DONT_MISS.map(card).join('').replaceAll('class="col-card reveal"', 'class="col-card col-card--contain reveal"');
    $$('.grid-3 .col-card').forEach((el, i) => el.style.setProperty('--d', ((i % 3) * 0.12) + 's'));

    // Client logos (two copies for a seamless loop)
    const logos = CLIENT_LOGOS.map(n => `<img src="assets/clients/${n}.png" alt="" loading="lazy">`).join('');
    $('#clientTrack').innerHTML = logos + logos;

    // Snowflakes in the season section
    const snow = $('.snow');
    if (snow && !reduced) {
      snow.innerHTML = Array.from({ length: 14 }, (_, i) =>
        `<span style="--l:${(i * 53) % 100}%;--s:${0.6 + (i % 4) * 0.25};--t:${9 + (i % 5) * 2}s;--dl:${-(i * 1.7)}s">❄</span>`).join('');
    }
  }

  /* =========================================================
     LISTING
     ========================================================= */
  const grid = $('#productGrid');
  if (grid) {
    const render = list => {
      grid.innerHTML = list.map((p, i) => `
        <a href="product.html" class="p-card" style="--d:${(i % 3) * 0.08 + Math.floor(i / 3) * 0.12}s">
          <span class="p-card__img"><img src="assets/products/${p.img}.webp" alt="${esc(p.name)}" loading="lazy"></span>
          <span class="p-card__name">${esc(p.name)}</span>
          <span class="p-card__meta"><span>${esc(p.meta)}</span><span>${esc(p.size)}</span></span>
        </a>`).join('');
      $('#count').textContent = list.length;
      requestAnimationFrame(() => $$('.p-card', grid).forEach(c => c.classList.add('is-in')));
    };
    render(PRODUCTS);

    $('#sort').addEventListener('change', e => {
      const v = e.target.value, list = [...PRODUCTS];
      if (v.startsWith('Name')) list.sort((a, b) => a.name.localeCompare(b.name));
      if (v === 'Size') list.sort((a, b) => parseFloat(a.size) - parseFloat(b.size));
      render(list);
    });

    // Filters
    const groups = $('#filterGroups');
    const box = (label, checked) => `
      <label class="check"><input type="checkbox" value="${esc(label)}" ${checked ? 'checked' : ''}><span class="check__box"></span><span>${esc(label)}</span></label>`;
    groups.innerHTML = FILTERS.map(f => `
      <div class="fgroup ${f.closed ? '' : 'is-open'}">
        <button type="button" class="fgroup__head" aria-expanded="${!f.closed}">${esc(f.title)}<span class="chev"></span></button>
        <div class="fgroup__body"><div>
          ${f.items.map(i => box(i, (f.checked || []).includes(i))).join('')}
          ${f.more ? `<div class="fgroup__more">${f.more.map(i => box(i, false)).join('')}</div><button type="button" class="show-more">Show ${f.more.length} more</button>` : ''}
        </div></div>
      </div>`).join('');

    groups.addEventListener('click', e => {
      const head = e.target.closest('.fgroup__head');
      if (head) { const g = head.parentElement; g.classList.toggle('is-open'); head.setAttribute('aria-expanded', g.classList.contains('is-open')); }
      const more = e.target.closest('.show-more');
      if (more) {
        const g = more.closest('.fgroup'); g.classList.toggle('show-all');
        const n = $$('.fgroup__more .check', g).length;
        more.textContent = g.classList.contains('show-all') ? 'Show less' : `Show ${n} more`;
      }
    });

    const chips = $('#chips');
    const syncChips = () => {
      chips.innerHTML = $$('input:checked', groups).map(i =>
        `<button type="button" class="chip" data-v="${esc(i.value)}"><span class="x" aria-hidden="true"></span>${esc(i.value)}</button>`).join('');
    };
    groups.addEventListener('change', syncChips);
    chips.addEventListener('click', e => {
      const c = e.target.closest('.chip'); if (!c) return;
      const input = $$('input', groups).find(i => i.value === c.dataset.v);
      if (input) input.checked = false;
      c.classList.add('is-out'); setTimeout(syncChips, 200);
    });
    $('#clearAll').addEventListener('click', () => { $$('input', groups).forEach(i => i.checked = false); syncChips(); });
    syncChips();

    $('#loadMore').addEventListener('click', e => { e.target.textContent = 'NO MORE PRODUCTS'; e.target.disabled = true; });
  }

  /* =========================================================
     PRODUCT DETAILS
     ========================================================= */
  const thumbs = $('#thumbs');
  if (thumbs) {
    const D = PRODUCT_DETAIL, main = $('#mainPhoto');
    thumbs.innerHTML = D.photos.slice(1).map((p, i) =>
      `<button type="button" class="thumb" data-src="assets/products/${p}.webp" aria-label="Photo ${i + 2}"><img src="assets/products/${p}.webp" alt=""></button>`).join('');
    const setMain = src => {
      main.classList.add('is-swapping');
      setTimeout(() => { main.src = src; main.onload = () => main.classList.remove('is-swapping'); }, 180);
    };
    thumbs.addEventListener('click', e => {
      const t = e.target.closest('.thumb'); if (!t) return;
      const active = t.classList.contains('is-active');
      $$('.thumb', thumbs).forEach(x => x.classList.remove('is-active'));
      if (active) setMain('assets/products/' + D.photos[0] + '.webp');
      else { t.classList.add('is-active'); setMain(t.dataset.src); }
    });

    $('#swatches').innerHTML = D.colors.map((c, i) =>
      `<button type="button" class="swatch ${i === 0 ? 'is-active' : ''}" style="--c:${c.hex}" data-name="${esc(c.name)}" aria-label="${esc(c.name)}"></button>`).join('');
    $('#swatches').addEventListener('click', e => {
      const s = e.target.closest('.swatch'); if (!s) return;
      $$('.swatch').forEach(x => x.classList.toggle('is-active', x === s));
      $('#colorName').textContent = s.dataset.name;
    });

    $('#sizes').innerHTML = D.sizes.map((s, i) =>
      `<label class="check"><input type="radio" name="size" value="${esc(s)}" ${i === 0 ? 'checked' : ''}><span class="check__box"></span><span>${esc(s)}</span></label>`).join('');
    $('#sizes').addEventListener('change', e => { $('#sizeName').textContent = e.target.value; });

    $('#finishes').innerHTML = D.finishes.map((f, i) =>
      `<button type="button" class="finish ${i === 0 ? 'is-active' : ''}">${esc(f)}</button>`).join('');
    $('#finishes').addEventListener('click', e => {
      const f = e.target.closest('.finish'); if (!f) return;
      $$('.finish').forEach(x => x.classList.toggle('is-active', x === f));
      const row = $$('#specs .spec').find(r => r.firstElementChild.textContent === 'Finish');
      if (row) row.lastElementChild.textContent = f.textContent;
    });

    $('#specs').innerHTML = D.specs.map(([k, v]) => `<div class="spec"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
  }

  observeReveals();
})();
