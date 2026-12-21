// Fill in the current year in the footer copyright on every page
(function () {
  function setYear() {
    var year = new Date().getFullYear();
    var spans = document.querySelectorAll('.copyright-year');
    for (var i = 0; i < spans.length; i++) spans[i].textContent = year;
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setYear);
  } else {
    setYear();
  }
})();
