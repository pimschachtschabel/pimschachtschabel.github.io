// Gives the sticky header its paper background once the page has moved, so
// the blooms can run up behind it at the top.
(function () {
  'use strict';
  var top = document.querySelector('.top');
  if (!top) return;
  var queued = false;
  var sync = function () {
    top.classList.toggle('is-stuck', window.scrollY > 40);
    queued = false;
  };
  window.addEventListener('scroll', function () {
    if (queued) return;
    queued = true;
    requestAnimationFrame(sync);
  }, { passive: true });
  sync();
})();
