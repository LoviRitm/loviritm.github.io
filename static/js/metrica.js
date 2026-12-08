'use strict';

/* ============================================================
   Яндекс.Метрика: счётчик 114952744.
   Админку и служебные просмотры с no_analytics=1 не считаем.
   ============================================================ */

(() => {
  if (location.pathname === '/admin' || location.pathname.startsWith('/admin/')) return;
  if (location.search.includes('no_analytics=1')) return;

  (function (m, e, t, r, i, k, a) {
    m[i] = m[i] || function () {
      (m[i].a = m[i].a || []).push(arguments);
    };
    m[i].l = 1 * new Date();
    for (let j = 0; j < document.scripts.length; j++) {
      if (document.scripts[j].src === r) return;
    }
    k = e.createElement(t);
    a = e.getElementsByTagName(t)[0];
    k.async = 1;
    k.src = r;
    a.parentNode.insertBefore(k, a);
  })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');

  window.ym(114952744, 'init', {
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    webvisor: true,
  });
})();
