// Greg Sings page: keep the content flush with the bottom of the fixed header/menu.
// The header is fixed at the top of the screen, so its viewport position is the
// same no matter how far down the page is scrolled. Don't add the scroll
// position: phones fire "resize" while scrolling (the address bar shows/hides),
// and adding it pushed the content far down the page.
(function () {
  var lastWidth = 0;

  function flush(force) {
    var header = document.querySelector('header');
    var body = document.querySelector('.body');
    if (!header || !body) return;
    // Ignore height-only resizes (address bar showing/hiding while scrolling)
    if (!force && window.innerWidth === lastWidth) return;
    lastWidth = window.innerWidth;
    body.style.top = Math.round(header.offsetHeight + header.offsetTop) + 'px';
  }

  document.addEventListener('DOMContentLoaded', function () { flush(true); });
  window.addEventListener('load', function () { flush(true); });
  window.addEventListener('resize', function () { flush(false); });
})();
