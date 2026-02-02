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
