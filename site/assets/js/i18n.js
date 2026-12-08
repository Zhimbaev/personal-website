(function () {
  'use strict';

  var messages = {
    en: {
      nameRequired: 'Please enter your name (2–80 characters).',
      emailRequired: 'Please enter a valid email address.',
      messageRequired: 'Please enter a message (10–1000 characters).',
      opening: 'Opening your email application…',
      subject: 'Message from'
    },
    ru: {
      nameRequired: 'Введите имя (от 2 до 80 символов).',
      emailRequired: 'Введите корректный адрес электронной почты.',
      messageRequired: 'Введите сообщение (от 10 до 1000 символов).',
      opening: 'Открываем ваше почтовое приложение…',
      subject: 'Сообщение от'
    },
    kk: {
      nameRequired: 'Атыңызды енгізіңіз (2–80 таңба).',
      emailRequired: 'Дұрыс электрондық пошта мекенжайын енгізіңіз.',
      messageRequired: 'Хабарламаны енгізіңіз (10–1000 таңба).',
      opening: 'Пошта қолданбаңыз ашылуда…',
      subject: 'Хабарлама жіберген:'
    }
  };

  function get(key) {
    var lang = (document.documentElement.lang || 'en').toLowerCase();
    var pack = messages[lang] || messages.en;
    return pack[key] || messages.en[key];
  }

  window.i18n = { get: get };
})();
