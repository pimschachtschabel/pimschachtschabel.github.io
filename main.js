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
