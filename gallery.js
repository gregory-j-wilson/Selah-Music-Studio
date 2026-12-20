(function () {
  var pills = document.querySelectorAll('.gallery-pill');
  var items = document.querySelectorAll('.gallery-item');
  var lightboxImg = document.querySelector('.gallery-lightbox-img');
  var lightboxCaption = document.querySelector('.gallery-lightbox-caption');

  pills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      var filter = pill.getAttribute('data-filter');
      pills.forEach(function (p) { p.classList.toggle('active', p === pill); });
      items.forEach(function (item) {
        item.hidden = filter !== 'all' && item.getAttribute('data-category') !== filter;
      });
    });
  });

  items.forEach(function (item) {
    var img = item.querySelector('img');
    item.querySelector('.gallery-thumb').addEventListener('click', function () {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = item.querySelector('figcaption').textContent;
    });
  });
})();
