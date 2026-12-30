/**
 * Shared external-news / press card rendering (home + /press/).
 */
(function () {
  'use strict';

  function pressYearFromDate(dateStr) {
    const m = String(dateStr || '').match(/^(20\d{2})/);
    return m ? m[1] : '';
  }

  function pressSrc(e, lang, fallbackSrc) {
    const o =
      lang === 'ko' ? e.outletKo || e.outlet : e.outlet || e.outletKo;
    const lab = o || fallbackSrc || 'UNIST News';
    return e.date ? `${lab} · ${e.date}` : lab;
  }

  function pressCovToggle(n, lang) {
    return lang === 'ko' ? `외 ${n}개 매체 보도` : `+${n} more coverage`;
  }

  function pressTitle(e, lang) {
    const raw =
      lang === 'ko'
        ? e.title
        : e.titleEn || e.title.replace(/^\[UNIST뉴스\]\s*/, '');
    return String(raw || '').replace(/^\[UNIST뉴스\]\s*/, '');
  }

  function pressRelated(e, lang) {
    if (!e.relatedLink) return '';
    const href = e.relatedLink.href || e.relatedLink.url;
    if (!href) return '';
    const label =
      lang === 'ko'
        ? e.relatedLink.labelKo || e.relatedLink.label
        : e.relatedLink.labelEn || e.relatedLink.label;
    if (!label) return '';
    const external = /^https?:\/\//i.test(href);
    return `<a class="pc-related" href="${href}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${label} →</a>`;
  }

  function pressCard(e, lang, fallbackSrc, assetRoot) {
    const R = assetRoot == null ? '' : assetRoot;
    const title = pressTitle(e, lang);
    const covN = (e.coverage && e.coverage.length) || 0;
    const cov = covN
      ? `<details class="pc-cov"><summary class="pc-cov-toggle">${pressCovToggle(covN, lang)}</summary><div class="pc-cov-panel">${e.coverage
          .map(
            (c) =>
              `<a class="pc-cov-chip" href="${c.url}" target="_blank" rel="noopener">${lang === 'ko' ? c.outletKo || c.outlet : c.outlet || c.outletKo}</a>`
          )
          .join('')}</div></details>`
      : '';
    const related = pressRelated(e, lang);
    const relatedWrap = related
      ? `<div class="pc-related-wrap">${related}</div>`
      : '';
    const imgPos = e.thumbnailObjectPosition
      ? ` style="object-position:${e.thumbnailObjectPosition}"`
      : '';
    return `<div class="pc"><a class="pc-main" href="${e.url}" target="_blank" rel="noopener noreferrer"><div class="im"><img src="${R}${e.thumbnail}" alt=""${imgPos}></div><div class="pc-body"><span class="date pc-src">${pressSrc(e, lang, fallbackSrc)}</span><h3>${title}</h3></div></a>${relatedWrap}${cov}</div>`;
  }

  function groupPressByYear(items) {
    const years = [];
    const byYear = new Map();
    (items || []).forEach((item) => {
      const y = pressYearFromDate(item.date);
      if (!byYear.has(y)) {
        byYear.set(y, []);
        years.push(y);
      }
      byYear.get(y).push(item);
    });
    return { years, byYear };
  }

  function pressThumbStyle(e) {
    return e.thumbnailObjectPosition
      ? ` style="object-position:${e.thumbnailObjectPosition}"`
      : '';
  }

  function pressCoveragePanel(e, lang) {
    const list = e.coverage || [];
    if (!list.length) return '';
    return `<div class="pc-cov-panel">${list
      .map(
        (c) =>
          `<a class="pc-cov-chip" href="${c.url}" target="_blank" rel="noopener noreferrer">${lang === 'ko' ? c.outletKo || c.outlet : c.outlet || c.outletKo}</a>`
      )
      .join('')}</div>`;
  }

  function pressHomeCard(e, lang, fallbackSrc, assetRoot) {
    const R = assetRoot == null ? '' : assetRoot;
    const title = pressTitle(e, lang);
    const covN = (e.coverage && e.coverage.length) || 0;
    const cov = covN
      ? `<details class="home-press-cov"><summary>${pressCovToggle(covN, lang)}</summary>${pressCoveragePanel(e, lang)}</details>`
      : '';
    const related = pressRelated(e, lang);
    return `<article class="home-press-card">
<a class="home-press-thumb" href="${e.url}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">
<img src="${R}${e.thumbnail}" alt="" loading="lazy"${pressThumbStyle(e)}>
</a>
<div class="home-press-body">
<span class="home-press-src">${pressSrc(e, lang, fallbackSrc)}</span>
<h3 class="home-press-title"><a href="${e.url}" target="_blank" rel="noopener noreferrer">${title}</a></h3>
${related ? `<div class="home-press-related">${related}</div>` : ''}
${cov}
</div>
</article>`;
  }

  function pressGridCard(e, lang, fallbackSrc, assetRoot) {
    const R = assetRoot == null ? '' : assetRoot;
    const title = pressTitle(e, lang);
    const related = pressRelated(e, lang);
    const covN = (e.coverage && e.coverage.length) || 0;
    const cov = covN
      ? `<details class="press-card-cov"><summary>${pressCovToggle(covN, lang)}</summary>${pressCoveragePanel(e, lang)}</details>`
      : '';
    const year = pressYearFromDate(e.date);
    const yearBadge = year ? `<span class="press-card-year">${year}</span>` : '';
    return `<article class="press-card">
<a class="press-card-media" href="${e.url}" target="_blank" rel="noopener noreferrer">
<img src="${R}${e.thumbnail}" alt="" loading="lazy"${pressThumbStyle(e)}>
${yearBadge}
</a>
<div class="press-card-body">
<span class="press-card-src">${pressSrc(e, lang, fallbackSrc)}</span>
<h3 class="press-card-title"><a href="${e.url}" target="_blank" rel="noopener noreferrer">${title}</a></h3>
${related ? `<div class="press-card-related">${related}</div>` : ''}
${cov}
</div>
</article>`;
  }

  function computePressStats(items) {
    const stories = (items || []).length;
    let outlets = 0;
    const years = [];
    (items || []).forEach((e) => {
      outlets += 1 + (e.coverage ? e.coverage.length : 0);
      const y = pressYearFromDate(e.date);
      if (y) years.push(Number(y));
    });
    years.sort((a, b) => a - b);
    const range =
      years.length > 1
        ? `${years[0]}–${years[years.length - 1]}`
        : years.length
          ? String(years[0])
          : '';
    return { stories, outlets, range };
  }

  window.PressRender = {
    pressCard,
    pressHomeCard,
    pressGridCard,
    pressSrc,
    pressTitle,
    pressRelated,
    pressCovToggle,
    pressCoveragePanel,
    pressThumbStyle,
    computePressStats,
    groupPressByYear,
    pressYearFromDate,
  };
})();