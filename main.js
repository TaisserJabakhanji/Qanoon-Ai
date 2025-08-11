const burger = document.getElementById('burger');
const navMenu = document.getElementById('navMenu');
const navReg = document.querySelector('.nav-registeration');

burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    navMenu.classList.toggle('show');
    navReg.classList.toggle('show');
});
