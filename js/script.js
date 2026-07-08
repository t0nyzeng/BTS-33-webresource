document.getElementById('footer-year').textContent = new Date().getFullYear();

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
