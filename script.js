// Seleciona elementos
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.navbar nav ul');
const navLinks = document.querySelectorAll('.navbar nav a');
const navbar = document.querySelector('.navbar');

// Abre/fecha o menu ao clicar no botão
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  hamburger.classList.toggle('active');
});

// Fecha o menu quando clicar em algum link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

// Muda a cor/fundo da navbar ao rolar a página
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});
