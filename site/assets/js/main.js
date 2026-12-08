(function () {
  'use strict';

  /* ---------- Navigation ---------- */
  function initNavigation() {
    var button = document.querySelector('.menu-button');
    var nav = document.getElementById('site-nav');
    if (!button || !nav) return;

    function setOpen(open) {
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
      nav.classList.toggle('is-open', open);
    }

    button.addEventListener('click', function () {
      setOpen(button.getAttribute('aria-expanded') !== 'true');
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        button.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (button.getAttribute('aria-expanded') === 'true' &&
          !nav.contains(event.target) &&
          !button.contains(event.target)) {
        setOpen(false);
      }
    });

    var links = nav.querySelectorAll('a[href]');
    var page = location.pathname.split('/').pop() || 'index.html';
    links.forEach(function (link) {
      var target = link.getAttribute('href').split('#')[0];
      if (target === page) {
        link.setAttribute('aria-current', 'page');
      }
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });
  }

  /* ---------- Language switcher ---------- */
  function initLanguageSwitcher() {
    var lang = document.documentElement.lang || 'en';
    try {
      localStorage.setItem('lang', lang);
    } catch (e) { /* storage unavailable */ }

    var switcher = document.querySelector('.lang-switcher');
    if (!switcher) return;

    var current = switcher.querySelector('a[hreflang="' + lang + '"]');
    if (current) {
      current.setAttribute('aria-current', 'true');
    }

    switcher.addEventListener('click', function (event) {
      var link = event.target.closest('a[hreflang]');
      if (!link) return;
      try {
        localStorage.setItem('lang', link.getAttribute('hreflang'));
      } catch (e) { /* storage unavailable */ }
    });
  }

  /* ---------- Contact form ---------- */
  function showError(field, message) {
    var wrapper = field.closest('.field');
    var error = wrapper ? wrapper.querySelector('.error') : null;
    field.setAttribute('aria-invalid', 'true');
    if (error) {
      error.textContent = message;
    }
  }

  function clearErrors(form) {
    form.querySelectorAll('[aria-invalid]').forEach(function (field) {
      field.removeAttribute('aria-invalid');
    });
    form.querySelectorAll('.error').forEach(function (error) {
      error.textContent = '';
    });
  }

  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  }

  function buildMailto(data) {
    var subject = window.i18n.get('subject') + ' ' + data.name;
    var body = data.message + '\n\n— ' + data.name + ' (' + data.email + ')';
    return 'mailto:z_zhimbaev@kbtu.kz?subject=' +
      encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    var status = form.querySelector('.form-status');

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearErrors(form);
      if (status) status.textContent = '';

      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var message = form.elements.message.value.trim();
      var valid = true;

      if (name.length < 2 || name.length > 80) {
        showError(form.elements.name, window.i18n.get('nameRequired'));
        valid = false;
      }
      if (!validEmail(email)) {
        showError(form.elements.email, window.i18n.get('emailRequired'));
        valid = false;
      }
      if (message.length < 10 || message.length > 1000) {
        showError(form.elements.message, window.i18n.get('messageRequired'));
        valid = false;
      }

      if (!valid) {
        var firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (status) status.textContent = window.i18n.get('opening');
      window.location.href = buildMailto({ name: name, email: email, message: message });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    initLanguageSwitcher();
    initContactForm();
  });
})();
