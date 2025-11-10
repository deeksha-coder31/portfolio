// Theme toggle with memory
const themeToggle = document.getElementById('themeToggle');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const savedTheme = localStorage.getItem('theme') || 'light';
document.body.classList.remove('light','dark');
document.body.classList.add(savedTheme);
themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

themeToggle.addEventListener('click', () => {
  const next = document.body.classList.contains('dark') ? 'light' : 'dark';
  document.body.classList.remove('light','dark');
  document.body.classList.add(next);
  localStorage.setItem('theme', next);
  themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
});

// Mobile menu
navToggle.addEventListener('click', () => navMenu.classList.toggle('open'));

// Smooth scroll (jQuery)
$('a[href^="#"]').on('click', function(e){
  const target = $($(this).attr('href'));
  if(target.length){
    e.preventDefault();
    $('html, body').animate({scrollTop: target.offset().top - 70}, 600);
    $('#navMenu').removeClass('open');
  }
});

// Active nav highlight on scroll
const sections = Array.from(document.querySelectorAll('section[id]'));
const navLinks = Array.from(document.querySelectorAll('#navMenu a'));
function setActive() {
  const scroll = window.scrollY + 100;
  let current = sections[0].id;
  for (const sec of sections) {
    if (scroll >= sec.offsetTop) current = sec.id;
  }
  navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));
}
window.addEventListener('scroll', setActive);
setActive();

// Reveal on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('show');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Animate skill bars when visible
const fills = document.querySelectorAll('.fill');
const barObserver = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const w = e.target.getAttribute('data-width');
      e.target.style.width = w + '%';
      barObserver.unobserve(e.target);
    }
  })
},{threshold:.4});
fills.forEach(f=>barObserver.observe(f));

// Project modals
document.querySelectorAll('.open-modal').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const id = btn.getAttribute('data-modal');
    document.getElementById(id).classList.add('open');
  });
});
document.querySelectorAll('.modal').forEach(m=>{
  m.addEventListener('click', (e)=>{
    if(e.target.classList.contains('modal') || e.target.classList.contains('modal-close')){
      m.classList.remove('open');
    }
  });
});
