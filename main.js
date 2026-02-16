const btnToggle = document.querySelector('.header__toggle');
const navMenu = document.querySelector('.nav');

btnToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    
    const icon = btnToggle.querySelector('img');
    if (navMenu.classList.contains('open')) {
        icon.src = './images/icon-close.svg';
    } else {
        icon.src = './images/icon-hamburger.svg';
    }
});