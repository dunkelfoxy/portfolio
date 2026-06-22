const menuBurger = document.querySelector('.menu-burger');

if (menuBurger) {
    menuBurger.addEventListener('click', () => {
        menuBurger.classList.toggle('open');
    });
}