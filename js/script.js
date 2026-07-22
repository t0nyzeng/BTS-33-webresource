// footer is not on the page yet — guard so the rest of the script still runs
var footerYear = document.getElementById('footer-year');
if (footerYear) footerYear.textContent = new Date().getFullYear();

// NOTE: the header/nav markup and its menu behaviour now live in
// js/site-header.js (the <site-header> component).

// hero slider — only runs on pages that actually have the slider
(function(){
  var dotsWrap = document.getElementById('heroDots');
  var slides = document.querySelectorAll('.hero-slide');
  if (!dotsWrap || !slides.length) return;

  var current = 0;
  var timer;

  slides.forEach(function(_, i){
    var b = document.createElement('button');
    if (i === 0) b.className = 'active';
    b.addEventListener('click', function(){ goTo(i); });
    dotsWrap.appendChild(b);
  });

  function goTo(i){
    slides[current].classList.remove('active');
    dotsWrap.children[current].classList.remove('active');
    current = (i + slides.length) % slides.length;
    slides[current].classList.add('active');
    dotsWrap.children[current].classList.add('active');
  }

  var prev = document.getElementById('heroPrev');
  var next = document.getElementById('heroNext');
  if (prev) prev.addEventListener('click', function(){ goTo(current - 1); resetTimer(); });
  if (next) next.addEventListener('click', function(){ goTo(current + 1); resetTimer(); });

  function resetTimer(){
    clearInterval(timer);
    timer = setInterval(function(){ goTo(current + 1); }, 6000);
  }
  resetTimer();
})();

// multi-page document carousel (e.g. Mindful Moments) — flip pages with the arrows
document.querySelectorAll('.doc-carousel').forEach(function(carousel){
  var slides = carousel.querySelectorAll('.doc-slide');
  if (!slides.length) return;

  var idx = 0;
  var indicator = carousel.querySelector('.doc-page-current');
  var prev = carousel.querySelector('.doc-arrow.prev');
  var next = carousel.querySelector('.doc-arrow.next');

  function show(i){
    slides[idx].classList.remove('active');
    idx = (i + slides.length) % slides.length;
    slides[idx].classList.add('active');
    if (indicator) indicator.textContent = idx + 1;
  }
  if (prev) prev.addEventListener('click', function(){ show(idx - 1); });
  if (next) next.addEventListener('click', function(){ show(idx + 1); });
});

// "download all" buttons — one click downloads several files.
// data-files is a comma-separated list of "path|savename" pairs.
document.querySelectorAll('[data-files]').forEach(function(btn){
  btn.addEventListener('click', function(e){
    e.preventDefault();
    btn.getAttribute('data-files').split(',').forEach(function(pair, i){
      var parts = pair.split('|');
      var href = parts[0].trim();
      var name = (parts[1] || '').trim();
      setTimeout(function(){
        var a = document.createElement('a');
        a.href = href;
        if (name) a.download = name;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }, i * 400);
    });
  });
});
