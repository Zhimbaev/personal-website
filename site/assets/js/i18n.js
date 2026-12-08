(function () {
  'use strict';

  var messages = {
    en: {
      nameRequired: 'Please enter your name (2–80 characters).',
      emailRequired: 'Please enter a valid email address.',
      messageRequired: 'Please enter a message (10–1000 characters).'
    },
    ru: {
      nameRequired: 'Введите имя (от 2 до 80 символов).',
      emailRequired: 'Введите корректный адрес электронной почты.',
      messageRequired: 'Введите сообщение (от 10 до 1000 символов).'
    },
    kk: {
      nameRequired: 'Атыңызды енгізіңіз (2–80 таңба).',
      emailRequired: 'Дұрыс электрондық пошта мекенжайын енгізіңіз.',
      messageRequired: 'Хабарламаны енгізіңіз (10–1000 таңба).'
    }
  };

  function get(key) {
    var lang = (document.documentElement.lang || 'en').toLowerCase();
    var pack = messages[lang] || messages.en;
    return pack[key] || messages.en[key];
  }

  window.i18n = { get: get };
})();
