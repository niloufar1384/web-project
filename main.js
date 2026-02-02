const photographers = {
  park: [
    { name: "هانیه ساجدی", img: "images/photographer11.jpg ", desc: "متخصص پرتره و عکاسی در طبیعت" },
    { name: "محمد رضایی", img: "images/photographer3.jpg", desc: "عکاس حرفه‌ای فضای باز و مستند" }
  ],
  beach: [
    { name: "سهیل احمدی", img: "images/22.jpg", desc: "عکاس عاشقانه و غروب در ساحل" },
    { name: "سعید بهرامی", img: "images/ee.jpg", desc: "عکاس خلاق با سبک سینمایی" }
  ],
  mountain: [
    { name: "پریسا نادری", img: "images/gg.jpg", desc: "عکاس طبیعت و حیات‌وحش" },
    { name: "کیوان شریفی", img: "images/33.jpg", desc: "تخصص در عکاسی مناظر کوهستانی" }
  ]
};

function showPhotographers(location) {
  const section = document.getElementById("photographer-section");
  const list = document.getElementById("photographers-list");
  list.innerHTML = "";

  photographers[location].forEach(p => {
    list.innerHTML += `
      <div class="col-md-3">
        <div class="card photographer-card glass-card">
          <img src="${p.img}" class="card-img-top" alt="${p.name}">
          <div class="card-body text-center">
            <h5 class="card-title">${p.name}</h5>
            <p class="card-text">${p.desc}</p>
            <a href="photogtapher.html" class="btn btn-outline-light btn-sm" style="color:white">مشاهده پروفایل</a>
          </div>
        </div>
      </div>`;
  });

  section.classList.remove("d-none");
  section.scrollIntoView({ behavior: "smooth" });
}
document.addEventListener('DOMContentLoaded', function() {
      const scrollBtn = document.getElementById('scrollTopBtn');
      
      // نمایش/مخفی کردن دکمه بر اساس اسکرول
      window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
          scrollBtn.classList.add('show');
          
          // تغییر استایل اگر اسکرول زیاد باشد
          if (window.scrollY > 1000) {
            scrollBtn.classList.add('scrolled-far');
          } else {
            scrollBtn.classList.remove('scrolled-far');
          }
        } else {
          scrollBtn.classList.remove('show');
          scrollBtn.classList.remove('scrolled-far');
        }
      });
      
      // عملکرد کلیک روی دکمه
      scrollBtn.addEventListener('click', function() {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
    });

    document.addEventListener('DOMContentLoaded', function() {
    const loadingScreen = document.getElementById('loadingScreen');
    
    // شبیه‌سازی لودینگ
    setTimeout(function() {
        loadingScreen.classList.add('fade-out');
        document.body.classList.add('loaded');
        
        // حذف صفحه لودینگ بعد از انیمیشن
        setTimeout(function() {
            loadingScreen.remove();
        }, 500);
    }, 2000); // 2 ثانیه لودینگ
});



