// Greg Sings page: keep the content flush with the bottom of the fixed header/menu
(function () {
  function flush() {
    var header = document.querySelector('header');
    var body = document.querySelector('.body');
    if (!header || !body) return;
    var rect = header.getBoundingClientRect();
    body.style.top = Math.round(rect.bottom + window.scrollY) + 'px';
  }
  document.addEventListener('DOMContentLoaded', flush);
  window.addEventListener('load', flush);
  window.addEventListener('resize', flush);
})();
