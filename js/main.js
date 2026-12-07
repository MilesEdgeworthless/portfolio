(function () {
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  var icons = Array.prototype.slice.call(document.querySelectorAll('.iconbar .icon'));
  var current = -1;

  function indexFromHash() {
    var id = decodeURIComponent(location.hash.replace('#', ''));
    var home = 0;
    for (var i = 0; i < slides.length; i++) {
      if (slides[i].id === id) return i;
      if (slides[i].id === 'home') home = i;
    }
    return home;
  }

  function show(i) {
    if (i === current) return;
    slides.forEach(function (s, n) {
      s.classList.toggle('active', n === i);
      var v = s.querySelector('video');
      if (!v) return;
      if (n === i) {
        v.currentTime = 0;
        var p = v.play();
        if (p && p.catch) p.catch(function () {});
      } else {
        v.pause();
      }
    });
    icons.forEach(function (ic, n) { ic.classList.toggle('active', n === i); });
    document.title = (slides[i].id === 'home' ? '' : slides[i].dataset.title + ' - ') + 'Frank Curry - Game Design Portfolio';
    current = i;
  }

  // Keep the address clean so a refresh always opens Home
  function clearHash() {
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  }

  function go(i) {
    show((i + slides.length) % slides.length);
  }

  icons.forEach(function (ic, n) {
    ic.addEventListener('click', function (e) { e.preventDefault(); go(n); });
  });

  document.querySelector('.arrow.prev').addEventListener('click', function () { go(current - 1); });
  document.querySelector('.arrow.next').addEventListener('click', function () { go(current + 1); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') go(current - 1);
    if (e.key === 'ArrowRight') go(current + 1);
  });
  // A link like .../#spell-showdown still opens that page directly
  window.addEventListener('hashchange', function () { show(indexFromHash()); clearHash(); });
  show(indexFromHash());
  clearHash();
})();
