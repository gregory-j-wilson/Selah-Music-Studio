(function () {
  var lastOpener = null;
  var activeSlider = null;

  function openModal(modal, opener) {
    lastOpener = opener;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modal.querySelector('.news-modal-close').focus();
  }

  function closeModal(modal) {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastOpener) lastOpener.focus();
  }

  document.querySelectorAll('[data-modal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openModal(document.getElementById(btn.getAttribute('data-modal')), btn);
    });
  });

  document.querySelectorAll('.news-modal').forEach(function (modal) {
    modal.querySelector('.news-modal-close').addEventListener('click', function () { closeModal(modal); });
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal(modal);
    });
    document.addEventListener('keydown', function (e) {
      if (!modal.hidden && e.key === 'Escape') closeModal(modal);
    });
  });

  document.querySelectorAll('.concert-slider').forEach(function (slider) {
    var modal = slider.closest('.news-modal');
    var slides = slider.querySelectorAll('.concert-slides img');
    var dotsBox = slider.querySelector('.concert-dots');
    var current = 0;
    var dots = [];

    function show(i) {
      current = (i + slides.length) % slides.length;
      slides.forEach(function (img, n) { img.classList.toggle('active', n === current); });
      dots.forEach(function (dot, n) { dot.classList.toggle('active', n === current); });
    }

    slides.forEach(function (img, n) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', 'Photo ' + (n + 1));
      dot.addEventListener('click', function () { show(n); });
      dotsBox.appendChild(dot);
      dots.push(dot);
    });

    slider.querySelector('.concert-prev').addEventListener('click', function () { show(current - 1); });
    slider.querySelector('.concert-next').addEventListener('click', function () { show(current + 1); });
    slider.addEventListener('pointerenter', function () { activeSlider = slider; });
    slider.addEventListener('focusin', function () { activeSlider = slider; });
    slider._show = function (step) { show(current + step); };
    document.addEventListener('keydown', function (e) {
      if (modal.hidden || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
      // Arrow keys move only one slideshow: the one last hovered/focused,
      // otherwise the first one visible on the current page of the modal
      var target = activeSlider && activeSlider.offsetParent !== null && modal.contains(activeSlider)
        ? activeSlider
        : Array.prototype.find.call(modal.querySelectorAll('.concert-slider'), function (s) { return s.offsetParent !== null; });
      if (target !== slider) return;
      show(current + (e.key === 'ArrowLeft' ? -1 : 1));
    });

    show(0);
  });

  // Pagination: a modal with data-per-page shows that many .concert blocks
  // per page (newest first) and adds Newer/Older + page-number buttons.
  document.querySelectorAll('.news-modal[data-per-page]').forEach(function (modal) {
    var perPage = parseInt(modal.getAttribute('data-per-page'), 10) || 3;
    var box = modal.querySelector('.news-modal-box');
    var items = Array.prototype.slice.call(box.querySelectorAll(':scope > .concert'));
    var pages = Math.ceil(items.length / perPage);
    if (pages <= 1) return;

    var nav = document.createElement('nav');
    nav.className = 'concert-pagination';
    nav.setAttribute('aria-label', 'Concert pages');
    var prev = document.createElement('button');
    prev.type = 'button';
    prev.className = 'concert-page-prev';
    prev.innerHTML = '&#8249; Newer';
    var next = document.createElement('button');
    next.type = 'button';
    next.className = 'concert-page-next';
    next.innerHTML = 'Older &#8250;';
    var nums = [];
    nav.appendChild(prev);
    for (var i = 0; i < pages; i++) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'concert-page-num';
      b.textContent = i + 1;
      b.setAttribute('aria-label', 'Page ' + (i + 1));
      (function (n) { b.addEventListener('click', function () { go(n); }); })(i);
      nav.appendChild(b);
      nums.push(b);
    }
    nav.appendChild(next);
    box.appendChild(nav);

    var page = 0;
    function go(n, keepScroll) {
      page = Math.max(0, Math.min(pages - 1, n));
      items.forEach(function (item, k) {
        item.hidden = Math.floor(k / perPage) !== page;
      });
      nums.forEach(function (b, k) {
        b.classList.toggle('active', k === page);
        if (k === page) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
      });
      prev.disabled = page === 0;
      next.disabled = page === pages - 1;
      activeSlider = null;
      if (!keepScroll) box.scrollTop = 0;
    }
    prev.addEventListener('click', function () { go(page - 1); });
    next.addEventListener('click', function () { go(page + 1); });
    go(0, true);
  });
})();
