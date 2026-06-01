/*!
 * foundation-tr
 * Foundation (Zurb) için Türkçe aria-label ve form validation lokalizasyonu
 * (c) 2026 İsmail Hakkı Eren — MIT
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.FoundationTR = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var strings = {
    close: 'Kapat',
    previous: 'Önceki',
    next: 'Sonraki',
    menu: 'Menü',
    openMenu: 'Menüyü aç',
    closeMenu: 'Menüyü kapat',
    showFilters: 'Filtreleri göster',
    hideFilters: 'Filtreleri gizle',
    pagination: 'Sayfalama',
    paginationCurrent: 'Geçerli sayfa',
    paginationFirst: 'İlk sayfa',
    paginationLast: 'Son sayfa',
    paginationGoTo: 'Sayfaya git',
    requiredField: 'Bu alan zorunludur',
    invalidEmail: 'Geçerli bir e-posta adresi giriniz',
    invalidUrl: 'Geçerli bir URL giriniz',
    invalidNumber: 'Geçerli bir sayı giriniz',
    tooShort: 'Çok kısa',
    tooLong: 'Çok uzun',
    patternMismatch: 'Format hatalı'
  };

  var ariaMap = {
    '[data-close]': 'close',
    '.close-button': 'close',
    '.orbit-previous': 'previous',
    '.orbit-next': 'next',
    '[data-toggle="offCanvas"]': 'openMenu',
    '.menu-icon': 'openMenu',
    '.pagination-previous': 'previous',
    '.pagination-next': 'next'
  };

  function apply(rootEl) {
    rootEl = rootEl || document;
    Object.keys(ariaMap).forEach(function (selector) {
      var key = ariaMap[selector];
      rootEl.querySelectorAll(selector).forEach(function (el) {
        if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', strings[key]);
      });
    });

    // Sayfalama text fallback
    rootEl.querySelectorAll('.pagination-previous a').forEach(function (a) {
      if (!a.textContent.trim()) a.textContent = strings.previous;
    });
    rootEl.querySelectorAll('.pagination-next a').forEach(function (a) {
      if (!a.textContent.trim()) a.textContent = strings.next;
    });
  }

  function setupValidationMessages(form) {
    if (!form) return;
    form.querySelectorAll('input, select, textarea').forEach(function (field) {
      field.addEventListener('invalid', function () {
        var v = field.validity;
        if (v.valueMissing) field.setCustomValidity(strings.requiredField);
        else if (v.typeMismatch && field.type === 'email') field.setCustomValidity(strings.invalidEmail);
        else if (v.typeMismatch && field.type === 'url') field.setCustomValidity(strings.invalidUrl);
        else if (v.tooShort) field.setCustomValidity(strings.tooShort);
        else if (v.tooLong) field.setCustomValidity(strings.tooLong);
        else if (v.patternMismatch) field.setCustomValidity(strings.patternMismatch);
        else field.setCustomValidity('');
      });
      field.addEventListener('input', function () { field.setCustomValidity(''); });
    });
  }

  function autoInit() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () {
        apply(document);
        document.querySelectorAll('form').forEach(setupValidationMessages);
      });
    } else {
      apply(document);
      document.querySelectorAll('form').forEach(setupValidationMessages);
    }
  }

  return { strings: strings, apply: apply, setupValidationMessages: setupValidationMessages, autoInit: autoInit };
});
