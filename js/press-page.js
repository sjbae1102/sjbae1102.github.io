(function () {
  'use strict';
  const PR = window.PressRender;
  const items =
    typeof externalNewsData !== 'undefined' ? externalNewsData : [];

  const T = {
    en: {
      over: 'In the press',
      title: 'Press coverage',
      intro:
        'Campus releases and media coverage of our research, newest first.',
      featured: 'Latest',
      statStories: (n) => `${n} stories`,
      statOutlets: (n) => `${n} outlets`,
      statYears: (r) => (r ? `${r}` : ''),
    },
    ko: {
      over: '언론 보도',
      title: '언론 보도 전체',
      intro: '연구 관련 캠퍼스 보도와 언론 기사를 최신순으로 모았습니다.',
      featured: '최신 보도',
      statStories: (n) => `보도 ${n}건`,
      statOutlets: (n) => `매체 ${n}건`,
      statYears: (r) => (r ? `${r}` : ''),
    },
  };

  function assetRoot() {
    return '../';
  }

  function featuredCard(e, lang, fallbackSrc) {
    const R = assetRoot();
    const title = PR.pressTitle(e, lang);
    const related = PR.pressRelated(e, lang);
    const cov = PR.pressCoveragePanel(e, lang);
    const covLabel =
      lang === 'ko'
        ? `언론 보도 ${(e.coverage || []).length}곳`
        : `Also in ${(e.coverage || []).length} outlets`;
    return `<article class="press-feature">
<a class="press-feature-media" href="${e.url}" target="_blank" rel="noopener noreferrer">
<img src="${R}${e.thumbnail}" alt="" loading="eager"${PR.pressThumbStyle(e)}>
</a>
<div class="press-feature-body">
<p class="press-feature-kicker">${T[lang].featured}</p>
<span class="press-feature-src">${PR.pressSrc(e, lang, fallbackSrc)}</span>
<h3 class="press-feature-title"><a href="${e.url}" target="_blank" rel="noopener noreferrer">${title}</a></h3>
${related ? `<div class="press-feature-related">${related}</div>` : ''}
${cov ? `<div class="press-feature-cov"><span class="press-feature-cov-label">${covLabel}</span>${cov}</div>` : ''}
</div>
</article>`;
  }

  function gridCard(e, lang, fallbackSrc, showYear) {
    const R = assetRoot();
    const title = PR.pressTitle(e, lang);
    const related = PR.pressRelated(e, lang);
    const covN = (e.coverage && e.coverage.length) || 0;
    const cov = covN
      ? `<details class="press-card-cov"><summary>${PR.pressCovToggle(covN, lang)}</summary>${PR.pressCoveragePanel(e, lang)}</details>`
      : '';
    const year = PR.pressYearFromDate(e.date);
    const yearBadge = showYear
      ? `<span class="press-card-year">${year}</span>`
      : '';
    return `<article class="press-card">
<a class="press-card-media" href="${e.url}" target="_blank" rel="noopener noreferrer">
<img src="${R}${e.thumbnail}" alt="" loading="lazy"${PR.pressThumbStyle(e)}>
${yearBadge}
</a>
<div class="press-card-body">
<span class="press-card-src">${PR.pressSrc(e, lang, fallbackSrc)}</span>
<h3 class="press-card-title"><a href="${e.url}" target="_blank" rel="noopener noreferrer">${title}</a></h3>
${related ? `<div class="press-card-related">${related}</div>` : ''}
${cov}
</div>
</article>`;
  }

  function render(lang) {
    lang = lang === 'ko' ? 'ko' : 'en';
    document.documentElement.lang = lang;
    const t = T[lang];
    const mount = document.getElementById('press-archive');
    const titleEl = document.getElementById('press-page-title');
    const overEl = document.getElementById('press-page-over');
    const introEl = document.getElementById('press-page-intro');
    const statsEl = document.getElementById('press-stats');
    if (!mount || !PR) return;

    if (titleEl) titleEl.textContent = t.title;
    if (overEl) overEl.textContent = t.over;
    if (introEl) introEl.textContent = t.intro;

    const fallbackSrc = lang === 'ko' ? 'UNIST 뉴스' : 'UNIST News';
    const { stories, outlets, range } = PR.computePressStats(items);
    if (statsEl) {
      statsEl.innerHTML = `<span class="press-stat">${t.statStories(stories)}</span><span class="press-stat">${t.statOutlets(outlets)}</span>${range ? `<span class="press-stat press-stat--muted">${t.statYears(range)}</span>` : ''}`;
    }

    if (!items.length) {
      mount.innerHTML = '';
      return;
    }

    const featured = items[0];
    const rest = items.slice(1);
    const { years, byYear } = PR.groupPressByYear(rest);

    const gridHtml = years
      .map((y) => {
        const yearItems = byYear.get(y) || [];
        let yearShown = false;
        const cards = yearItems
          .map((e) => {
            const showYear = !yearShown;
            yearShown = true;
            return gridCard(e, lang, fallbackSrc, showYear);
          })
          .join('');
        return `<div class="press-year-block" data-year="${y}"><div class="press-grid">${cards}</div></div>`;
      })
      .join('');

    mount.innerHTML = `${featuredCard(featured, lang, fallbackSrc)}${rest.length ? `<div class="press-archive-grid">${gridHtml}</div>` : ''}`;
  }

  window.PressPage = { render };
  render(localStorage.getItem('language') || 'en');
})();