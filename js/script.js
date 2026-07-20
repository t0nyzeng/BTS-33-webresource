// footer is not on the page yet — guard so the rest of the script still runs
var footerYear = document.getElementById('footer-year');
if (footerYear) footerYear.textContent = new Date().getFullYear();

document.getElementById('menuToggle').addEventListener('click', function(){
  document.getElementById('mainNav').classList.toggle('open');
});

document.querySelectorAll('.has-dropdown > .top-link').forEach(function(link){
  link.addEventListener('click', function(e){
    if (window.innerWidth <= 900) {
      e.preventDefault();
      link.parentElement.classList.toggle('open');
    }
  });
});

// fly-outs are hover-only on desktop; on mobile there is no hover,
// so tapping the label expands it
document.querySelectorAll('.has-flyout > .sub-link').forEach(function(link){
  link.addEventListener('click', function(){
    if (window.innerWidth <= 900) {
      link.parentElement.classList.toggle('open');
    }
  });
});

// hero slider
(function(){
  var slides = document.querySelectorAll('.hero-slide');
  var dotsWrap = document.getElementById('heroDots');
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

  document.getElementById('heroPrev').addEventListener('click', function(){ goTo(current - 1); resetTimer(); });
  document.getElementById('heroNext').addEventListener('click', function(){ goTo(current + 1); resetTimer(); });

  function resetTimer(){
    clearInterval(timer);
    timer = setInterval(function(){ goTo(current + 1); }, 6000);
  }
  resetTimer();
})();
