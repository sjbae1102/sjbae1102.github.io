(function () {
  'use strict';
  const PR = window.PressRender;
  const items =
    typeof externalNewsData !== 'undefined' ? externalNewsData : [];

  const T = {
    en: {
      over: 'In the press',
      title: 'Press coverage',
      intro: (n) =>
        `${n} campus and media stories about our research (newest first).`,
    },
    ko: {
      over: '언론 보도',
      title: '언론 보도 전체',
      intro: (n) => `연구 관련 캠퍼스·언론 보도 ${n}건 (최신순).`,
    },
  };

  function render(lang) {
    lang = lang === 'ko' ? 'ko' : 'en';
    document.documentElement.lang = lang;
    const t = T[lang];
    const mount = document.getElementById('press-archive');
    const titleEl = document.getElementById('press-page-title');
    const overEl = document.getElementById('press-page-over');
    const introEl = document.getElementById('press-page-intro');
    if (!mount || !PR) return;

    if (titleEl) titleEl.textContent = t.title;
    if (overEl) overEl.textContent = t.over;
    if (introEl) introEl.textContent = t.intro(items.length);

    const { years, byYear } = PR.groupPressByYear(items);
    const fallbackSrc = lang === 'ko' ? 'UNIST 뉴스' : 'UNIST News';
    const root = '..';
    mount.innerHTML = years
      .map((y) => {
        const cards = (byYear.get(y) || [])
          .map((e) => PR.pressCard(e, lang, fallbackSrc, root + '/'))
          .join('');
        return `<div class="press-year-wrap"><div class="press-year">${y}</div><div class="press-list press-list--archive">${cards}</div></div>`;
      })
      .join('');
  }

  window.PressPage = { render };
  render(localStorage.getItem('language') || 'en');
})();