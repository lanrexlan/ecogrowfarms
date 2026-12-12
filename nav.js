(function () {
  var btn = document.getElementById('menu-btn');
  var head = document.getElementById('masthead');
  if (!btn || !head) return;
  btn.addEventListener('click', function () {
    var open = head.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  head.querySelectorAll('.nav a').forEach(function (a) {
    a.addEventListener('click', function () {
      head.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
})();
