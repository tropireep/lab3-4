document.addEventListener("DOMContentLoaded", function() {
    const burger = document.getElementById('burger-menu');
    const nav = document.querySelector('.nav');
    const body = document.body;
    if (burger && nav) {
        burger.addEventListener('click', function() {
            burger.classList.toggle('active');
            nav.classList.toggle('active');
        
            body.classList.toggle('lock'); 
        });
    }
    const navLinks = document.querySelectorAll('.nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active'); 
            nav.classList.remove('active'); 
            body.classList.remove('lock');
        });
    });
});