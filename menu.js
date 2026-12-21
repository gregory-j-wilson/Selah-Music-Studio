// Hamburger menu toggle. Plain JavaScript, so it works even if jQuery
// is slow or fails to load.
(function () {
  function init() {
    var burgers = document.querySelectorAll('.burger');
    for (var i = 0; i < burgers.length; i++) {
      burgers[i].addEventListener('click', function (e) {
        e.preventDefault();
        var navs = document.querySelectorAll('.main-nav');
        for (var j = 0; j < navs.length; j++) navs[j].classList.toggle('open');
      });
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
