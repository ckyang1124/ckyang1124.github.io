(function () {
  var box = document.querySelector('.filters');
  var buttons = box.querySelectorAll('button');
  box.hidden = false;
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    buttons.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    document.querySelectorAll('.year').forEach(function (y) {
      var any = false;
      y.querySelectorAll('.pub').forEach(function (p) {
        var show = !b.dataset.topic || p.dataset.topics.split(' ').indexOf(b.dataset.topic) > -1;
        p.hidden = !show;
        any = any || show;
      });
      y.hidden = !any;
    });
  });
})();
