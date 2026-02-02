const links = document.querySelectorAll('.menu-link');
const sections = document.querySelectorAll('.section');

links.forEach(link => {
    link.addEventListener('click', () => {
        links.forEach(l => l.classList.remove('active'));
        link.classList.add('active');

        sections.forEach(sec => sec.classList.remove('active'));
        document.getElementById(link.dataset.target).classList.add('active');
    });
});