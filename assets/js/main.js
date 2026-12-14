// Opens and closes the menu on small screens.
(function () {
  var button = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (!button || !nav) return;
  button.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
})();

// "Read more" / "Show less" button below the text.
document.querySelectorAll('.toggle-more').forEach(function (btn) {
  var box = document.getElementById(btn.getAttribute('aria-controls'));
  btn.addEventListener('click', function () {
    var opening = box.hidden;
    box.hidden = !opening;
    btn.setAttribute('aria-expanded', opening ? 'true' : 'false');
    btn.textContent = opening ? btn.dataset.less : btn.dataset.more;
    if (!opening) btn.scrollIntoView({ block: 'nearest' });
  });
});
// Success stories: slider and full-story windows.
document.querySelectorAll('[data-carousel]').forEach(function (car) {
  var track = car.querySelector('.carousel-track');
  var count = track.children.length;
  var dots = car.querySelectorAll('[data-dot]');
  function current() { return Math.round(track.scrollLeft / track.clientWidth); }
  function go(i) {
    i = (i + count) % count;
    track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
  }
  function update() {
    var i = current();
    dots.forEach(function (d, k) { d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
  }
  var prev = car.querySelector('[data-prev]');
  var next = car.querySelector('[data-next]');
  if (prev) prev.addEventListener('click', function () { go(current() - 1); });
  if (next) next.addEventListener('click', function () { go(current() + 1); });
  dots.forEach(function (d) { d.addEventListener('click', function () { go(Number(d.dataset.dot)); }); });
  track.addEventListener('scroll', function () { window.requestAnimationFrame(update); });
  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(current() + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(current() - 1); }
  });
  update();
});
document.querySelectorAll('.story-open').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var dlg = document.getElementById(btn.dataset.story);
    if (dlg && dlg.showModal) dlg.showModal();
  });
});
document.querySelectorAll('.story-dialog').forEach(function (dlg) {
  dlg.querySelector('[data-close]').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
});
