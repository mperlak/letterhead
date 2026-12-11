/* templates/brochure/brochure.js: the optional reader toggles of a brochure,
 * language (two languages in one file) and units (metric or imperial).
 * Every word is already in the HTML: the first language in .l1, the second
 * in .l2, metric values in .u-m, imperial ones in .u-i. This script only
 * shows the toggle bar, flips data-lang / data-units on <html> (the CSS
 * hides the other copy) and keeps aria-pressed and <html lang> in step. It
 * never writes text and never moves an element. Without it the document
 * reads whole in its first language and in metric units.
 * It runs in a frame with sandbox="allow-scripts" and no allow-same-origin,
 * where storage throws: the choice lives only as long as the page.
 * apply-template.mjs puts it into the document. */
(function () {
  'use strict';
  var doc = document;
  var root = doc.documentElement;
  var bar = doc.querySelector('.brochure .toggles');
  if (!bar) return;
  var firstLang = root.getAttribute('lang') || '';
  var shown = 0;

  function press(group, button) {
    Array.prototype.forEach.call(group.querySelectorAll('button'), function (b) {
      b.setAttribute('aria-pressed', b === button ? 'true' : 'false');
    });
  }

  Array.prototype.forEach.call(bar.querySelectorAll('[data-toggle]'), function (group) {
    var kind = group.getAttribute('data-toggle');
    var needed = kind === 'lang' ? doc.querySelector('.brochure .l2') : kind === 'units' ? doc.querySelector('.brochure .u-i') : null;
    if (!needed) { group.hidden = true; return; }
    shown++;
    group.addEventListener('click', function (e) {
      var button = e.target.closest ? e.target.closest('button[data-value]') : null;
      if (!button || !group.contains(button)) return;
      var value = button.getAttribute('data-value');
      if (kind === 'lang') {
        if (value === '2') root.setAttribute('data-lang', '2');
        else root.removeAttribute('data-lang');
        root.setAttribute('lang', button.getAttribute('data-code') || firstLang);
      } else {
        if (value === 'imperial') root.setAttribute('data-units', 'imperial');
        else root.removeAttribute('data-units');
      }
      press(group, button);
    });
  });
  if (shown) bar.hidden = false;
})();
