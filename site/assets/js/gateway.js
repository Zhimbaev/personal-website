(function () {
  'use strict';

  var saved = null;
  try {
    saved = localStorage.getItem('lang');
  } catch (e) {
    saved = null;
  }

  var lang = saved;
  if (lang !== 'kk' && lang !== 'ru' && lang !== 'en') {
    var nav = (navigator.language || 'en').toLowerCase();
    if (nav.indexOf('kk') === 0) {
      lang = 'kk';
    } else if (nav.indexOf('ru') === 0) {
      lang = 'ru';
    } else {
      lang = 'en';
    }
  }

  var path = lang === 'en' ? './en/' : './' + lang + '/';
  window.location.replace(path);
})();
