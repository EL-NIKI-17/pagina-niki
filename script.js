function openLb(src) {
  var lb = document.getElementById('lightbox');
  var img = document.getElementById('lbImg');
  img.src = src;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

document.getElementById('lightbox').addEventListener('click', function(e) {
  if (e.target === this || e.target.classList.contains('close-lb')) {
    this.classList.remove('open');
    document.body.style.overflow = '';
  }
});

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    document.getElementById('lightbox').classList.remove('open');
    document.body.style.overflow = '';
  }
});

(function() {
  var bars = document.querySelectorAll('.bar-fill');
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var w = entry.target.getAttribute('data-w');
        entry.target.style.width = w + '%';
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(function(b) { obs.observe(b); });
})();
