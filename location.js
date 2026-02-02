const sidebar = document.querySelector('.sidebar');
const openBtn = document.querySelector('.open-btn');
const closeBtn = document.querySelector('.close-btn');

openBtn.addEventListener('click', () => {
  sidebar.classList.add('open');
});

closeBtn.addEventListener('click', () => {
  sidebar.classList.remove('open');
});


// شبیه‌سازی فرآیند لودینگ
        document.addEventListener('DOMContentLoaded', function() {
            const progressBar = document.getElementById('progressBar');
            const percentage = document.getElementById('percentage');
            const loadingContainer = document.getElementById('loadingContainer');
            let progress = 0;
            
            // افزایش درصد لودینگ
            const interval = setInterval(() => {
                progress += Math.random() * 15;
                if (progress > 100) {
                    progress = 100;
                    clearInterval(interval);
                    
                    // تاخیر قبل از پنهان کردن صفحه لودینگ
                    setTimeout(() => {
                        loadingContainer.classList.add('fade-out');
                        
                        // نمایش پیام اتمام لودینگ (در عمل اینجا سایت لود می‌شود)
                        setTimeout(() => {
                            

                              
                           window.location.href = "main.html";
                        }, 800);
                    }, 500);
                }
                
                // به‌روزرسانی نوار پیشرفت و درصد
                progressBar.style.width = `${progress}%`;
                percentage.textContent = `${Math.floor(progress)}%`;
            }, 300);
            
            // انیمیشن برای نقطه مرکزی
            const centerDot = document.querySelector('.center-dot');
            setInterval(() => {
                centerDot.style.animation = 'glow 1.5s ease-in-out';
                setTimeout(() => {
                    centerDot.style.animation = '';
                }, 1500);
            }, 3000);
        });



        // داده نمونه عکاسان برای هر مکان
const photographersData = {
    park: [
        { name: "علی رضایی", img: "images/photographers/p1.jpg", specialty: "پرتره" },
        { name: "مریم کریمی", img: "images/photographers/p2.jpg", specialty: "خانوادگی" }
    ],
    beach: [
        { name: "سارا موسوی", img: "images/photographers/p3.jpg", specialty: "غروب و عاشقانه" },
        { name: "حسن مرادی", img: "images/photographers/p4.jpg", specialty: "طبیعت و ساحل" }
    ],
    mountain: [
        { name: "پویا احمدی", img: "images/photographers/p5.jpg", specialty: "طبیعت و ماجراجویی" },
        { name: "فاطمه نادری", img: "images/photographers/p6.jpg", specialty: "اکشن و پرتره" }
    ]
};

// تابع نمایش عکاسان
function showPhotographers(location) {
    const section = document.getElementById("photographer-section");
    const list = document.getElementById("photographers-list");
    
    // پاک کردن لیست قبلی
    list.innerHTML = "";

    if (photographersData[location]) {
        photographersData[location].forEach(p => {
            const card = document.createElement("div");
            card.className = "col-md-3";
            card.innerHTML = `
                <div class="card glass-card text-center">
                    <img src="${p.img}" class="card-img-top" alt="${p.name}">
                    <div class="card-body">
                        <h5 class="card-title">${p.name}</h5>
                        <p class="card-text">${p.specialty}</p>
                    </div>
                </div>
            `;
            list.appendChild(card);
        });

        // نمایش بخش عکاسان
        section.classList.remove("d-none");
        section.scrollIntoView({ behavior: "smooth" });
    } else {
        section.classList.add("d-none");
    }
}
