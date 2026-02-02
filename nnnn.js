const menuToggle = document.getElementById("menuToggle");
const sidebar = document.querySelector(".sidebar");

// وقتی روی دکمه منو کلیک شد
menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("show"); // کلاس show اضافه/حذف می‌شود
});

// سوئیچ بین بخش‌ها
const links = document.querySelectorAll(".menu-link");
const sections = document.querySelectorAll(".section");

links.forEach(link => {
    link.addEventListener("click", () => {
        links.forEach(l => l.classList.remove("active"));
        sections.forEach(s => s.classList.remove("active"));

        link.classList.add("active");
        document.getElementById(link.dataset.target).classList.add("active");

        // وقتی روی لینک موبایل کلیک شد، سایدبار بسته شود
        sidebar.classList.remove("show");
    });
});
