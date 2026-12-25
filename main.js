// Gives the sticky header its paper background once the page has moved, so
// the blooms can run up behind it at the top. On a phone the header is not
// sticky: is-away tells the CSS it has scrolled off, and the booking button
// moves to a strip along the foot of the screen. is-asking is set while a
// booking button or the closing block is on screen, so the strip never sits
// on top of the thing it points to.
(function () {
  'use strict';
  var top = document.querySelector('.top');
  if (!top) return;
  var queued = false;
  var sync = function () {
    top.classList.toggle('is-stuck', window.scrollY > 40);
    top.classList.toggle('is-away', window.scrollY > top.offsetHeight);
    queued = false;
  };
  window.addEventListener('scroll', function () {
    if (queued) return;
    queued = true;
    requestAnimationFrame(sync);
  }, { passive: true });
  sync();

  if (!('IntersectionObserver' in window)) return;
  var asks = document.querySelectorAll('#book-pim, main .btn[href="#book-pim"], main .btn[href="#get-in-touch"]');
  var seen = new Set();
  var watch = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target);
    });
    top.classList.toggle('is-asking', seen.size > 0);
  });
  asks.forEach(function (el) { watch.observe(el); });
})();

// The bloom that closes every page waits as nothing until the footer comes
// into view, then develops once. Skipped with reduced motion; the CSS only
// animates it under no-preference anyway.
(function () {
  'use strict';
  var close = document.querySelector('.close');
  var foot = document.querySelector('.foot');
  if (!close || !foot || !('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  close.classList.add('is-waiting');
  var watch = new IntersectionObserver(function (entries) {
    if (!entries[0].isIntersecting) return;
    close.classList.remove('is-waiting');
    close.classList.add('is-seen');
    watch.disconnect();
  }, { threshold: .5 });
  watch.observe(foot);
})();

// Booking by email. Put the public address between the quotes and every
// booking button on the site opens a message with the three questions filled
// in. While it is empty the buttons stay as they are in the HTML: LinkedIn.
(function () {
  'use strict';
  var BOOKING_EMAIL = '';
  if (!BOOKING_EMAIL) return;
  var body = 'Hi Pim,\n\nWhen and where:\n\nWho is in the room:\n\nWhat we have in mind:\n\n';
  var mail = function (subject) {
    return 'mailto:' + BOOKING_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  };
  document.querySelectorAll('[data-book]').forEach(function (a) {
    a.href = mail('Speaking enquiry');
    a.textContent = 'Email me about a talk';
    a.removeAttribute('target');
    a.removeAttribute('rel');
  });
  document.querySelectorAll('[data-book-note]').forEach(function (p) {
    p.textContent = 'Opens a new email with the three points filled in.';
  });
  document.querySelectorAll('[data-talk]').forEach(function (a) {
    a.href = mail('Speaking enquiry: ' + a.getAttribute('data-talk'));
  });
})();

// The film on the home page: a large play button over the still. The video
// has the browser's own controls, so it also plays without this script.
(function () {
  'use strict';
  var film = document.querySelector('.film');
  if (!film) return;
  var video = film.querySelector('video');
  var play = film.querySelector('.film__play');
  video.controls = false;
  play.hidden = false;
  play.addEventListener('click', function () {
    play.hidden = true;
    video.controls = true;
    video.play();
    video.focus();
  });
})();
