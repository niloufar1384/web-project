// navigation بین بخش‌ها
const links = document.querySelectorAll('.menu-link');
const sections = document.querySelectorAll('.section');

links.forEach(link => {
    link.addEventListener('click', () => {
        // حذف کلاس فعال از تمام لینک‌ها
        links.forEach(l => l.classList.remove('active'));
        // افزودن کلاس فعال به لینک کلیک شده
        link.classList.add('active');

        // مخفی کردن همه بخش‌ها
        sections.forEach(sec => sec.classList.remove('active'));
        // نمایش بخش مربوطه
        document.getElementById(link.dataset.target).classList.add('active');
    });
});



