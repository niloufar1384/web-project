// JavaScript برای صفحه قوانین

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll for sidebar links
    const sidebarLinks = document.querySelectorAll('.rules-sidebar .nav-link');
    
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
                
                // Update active link
                sidebarLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
    
    // Highlight active section on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('.rules-section');
        const scrollPosition = window.scrollY + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                sidebarLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
    
    // Initialize first section as active
    if (sidebarLinks.length > 0) {
        sidebarLinks[0].classList.add('active');
    }
});

// Confirm Rules Acceptance
function confirmAcceptRules() {
    const modal = new bootstrap.Modal(document.getElementById('confirmModal'));
    modal.show();
}

function acceptRules() {
    const modal = bootstrap.Modal.getInstance(document.getElementById('confirmModal'));
    
    // ذخیره در localStorage
    localStorage.setItem('rulesAccepted', 'true');
    
    // نمایش پیام موفقیت
    alert('قوانین با موفقیت تأیید شد!');
    
    // بستن مودال
    modal.hide();
    
    // تغییر دکمه
    const confirmBtn = document.querySelector('.btn-gold');
    if (confirmBtn) {
        confirmBtn.innerHTML = '<i class="fas fa-check-circle me-2"></i>قوانین تأیید شد';
        confirmBtn.classList.remove('btn-gold');
        confirmBtn.classList.add('btn-success');
        confirmBtn.disabled = true;
    }
}

// Contact Modal Function
function showContactModal() {
    alert('برای پرسش سوالات خود می‌توانید از صفحه تماس با ما استفاده کنید.');
}

// Check if rules are already accepted
document.addEventListener('DOMContentLoaded', function() {
    if (localStorage.getItem('rulesAccepted') === 'true') {
        const confirmBtn = document.querySelector('.btn-gold');
        if (confirmBtn && confirmBtn.textContent.includes('تأیید قوانین')) {
            confirmBtn.innerHTML = '<i class="fas fa-check-circle me-2"></i>قوانین تأیید شد';
            confirmBtn.classList.remove('btn-gold');
            confirmBtn.classList.add('btn-success');
            confirmBtn.disabled = true;
        }
    }
});

// Print Rules Function
function printRules() {
    window.print();
}

// Download Rules as PDF
function downloadRules() {
    alert('این قابلیت به زودی اضافه خواهد شد.');
}