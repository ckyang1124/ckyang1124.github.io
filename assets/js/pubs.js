(function () {
  document.querySelectorAll('.copy').forEach(function (b) {
    if (!navigator.clipboard) return;
    b.hidden = false;
    b.addEventListener('click', function () {
      navigator.clipboard.writeText(b.nextElementSibling.textContent).then(function () {
        b.textContent = 'Copied';
        setTimeout(function () { b.textContent = 'Copy'; }, 1600);
      });
    });
  });
  var d = document.querySelector('.zoom');
  if (!d || !d.showModal) return;
  document.querySelectorAll('a.figure').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      var i = d.querySelector('img');
      i.src = a.href;
      i.alt = a.querySelector('img').alt;
      d.showModal();
    });
  });
  d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
})();
