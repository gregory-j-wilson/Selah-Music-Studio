(function () {
  var lastOpener = null;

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
    document.addEventListener('keydown', function (e) {
      if (modal.hidden) return;
      if (e.key === 'ArrowLeft') show(current - 1);
      if (e.key === 'ArrowRight') show(current + 1);
    });

    show(0);
  });
})();
