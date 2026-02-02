// Toast System
class ToastSystem {
    constructor() {
        this.container = document.getElementById('toastContainer');
        this.successTemplate = document.getElementById('successToastTemplate');
        this.errorTemplate = document.getElementById('errorToastTemplate');
    }
    
    showSuccess(message) {
        const toastEl = this.successTemplate.cloneNode(true);
        toastEl.classList.remove('d-none');
        toastEl.querySelector('.toast-body').textContent = message;
        this.container.appendChild(toastEl);
        
        const toast = new bootstrap.Toast(toastEl, { delay: 3000 });
        toast.show();
        
        // Remove after hiding
        toastEl.addEventListener('hidden.bs.toast', () => {
            toastEl.remove();
        });
    }
    
    showError(message) {
        const toastEl = this.errorTemplate.cloneNode(true);
        toastEl.classList.remove('d-none');
        toastEl.querySelector('.toast-body').textContent = message;
        this.container.appendChild(toastEl);
        
        const toast = new bootstrap.Toast(toastEl, { delay: 5000 });
        toast.show();
        
        // Remove after hiding
        toastEl.addEventListener('hidden.bs.toast', () => {
            toastEl.remove();
        });
    }
}

// Initialize Toast System
const toastSystem = new ToastSystem();

// Modal Functions
function showLoginModal() {
    const modal = new bootstrap.Modal(document.getElementById('loginModal'));
    modal.show();
}

function showRegisterModal() {
    toastSystem.showSuccess('صفحه ثبت نام به زودی اضافه خواهد شد');
}

function showBookingModal() {
    const modal = new bootstrap.Modal(document.getElementById('bookingModal'));
    modal.show();
}

function showPhotographerModal(id) {
    const photographers = {
        1: {
            name: 'هانیه ساجدی',
            specialty: 'متخصص پرتره و طبیعت',
            experience: '۸ سال',
            rating: 4.7,
            description: 'عکاس حرفه‌ای با تخصص در عکاسی پرتره و طبیعت. دارای مدرک بین‌المللی عکاسی از دانشگاه تهران.',
            portfolio: '۱۵۰+ پروژه موفق'
        },
        2: {
            name: 'محمد رضایی',
            specialty: 'عکاس منظره و فضای باز',
            experience: '۱۰ سال',
            rating: 5.0,
            description: 'برنده جوایز متعدد عکاسی منظره. تخصص در عکاسی از طبیعت و مناظر شهری.',
            portfolio: '۲۰۰+ پروژه موفق'
        },
        3: {
            name: 'پریسا نادری',
            specialty: 'عکاس عروسی و خانوادگی',
            experience: '۶ سال',
            rating: 4.0,
            description: 'متخصص در عکاسی مراسمات و جشن‌ها. ایجاد خاطرات ماندگار با نگاه هنری.',
            portfolio: '۱۰۰+ پروژه موفق'
        }
    };
    
    const photographer = photographers[id];
    const modal = new bootstrap.Modal(document.getElementById('photographerModal'));
    
    document.getElementById('photographerModalTitle').textContent = `پروفایل ${photographer.name}`;
    
    document.getElementById('photographerModalContent').innerHTML = `
        <div class="row">
            <div class="col-md-4 text-center">
                <img src="https://via.placeholder.com/200/1a1a1a/ffffff?text=${photographer.name.charAt(0)}" 
                     class="img-fluid rounded-circle mb-3" alt="${photographer.name}">
                <h4 class="gold-text">${photographer.name}</h4>
                <p class="text-muted">${photographer.specialty}</p>
                <div class="rating mb-3">
                    ${'<i class="fas fa-star gold-text"></i>'.repeat(Math.floor(photographer.rating))}
                    ${photographer.rating % 1 !== 0 ? '<i class="fas fa-star-half-alt gold-text"></i>' : ''}
                    <span class="ms-2">${photographer.rating}</span>
                </div>
            </div>
            <div class="col-md-8">
                <h5 class="gold-text mb-3">درباره عکاس</h5>
                <p class="mb-4">${photographer.description}</p>
                
                <div class="row mb-4">
                    <div class="col-6">
                        <div class="info-item">
                            <small class="text-muted">تجربه</small>
                            <p class="mb-0 gold-text">${photographer.experience}</p>
                        </div>
                    </div>
                    <div class="col-6">
                        <div class="info-item">
                            <small class="text-muted">پورتفولیو</small>
                            <p class="mb-0 gold-text">${photographer.portfolio}</p>
                        </div>
                    </div>
                </div>
                
                <div class="d-flex gap-2">
                    <button class="btn btn-gold flex-grow-1" onclick="bookThisPhotographer(${id})">
                        <i class="fas fa-calendar-check me-2"></i> رزرو جلسه
                    </button>
                    <button class="btn btn-outline-gold" onclick="contactPhotographer(${id})">
                        <i class="fas fa-envelope me-2"></i> تماس
                    </button>
                </div>
            </div>
        </div>
    `;
    
    modal.show();
}

function showImageModal(imageSrc, title) {
    document.getElementById('imageModalTitle').textContent = title;
    document.getElementById('modalImage').src = imageSrc;
    document.getElementById('modalImage').alt = title;
    
    const modal = new bootstrap.Modal(document.getElementById('imageModal'));
    modal.show();
}

function showGalleryModal() {
    toastSystem.showSuccess('گالری کامل به زودی اضافه خواهد شد');
}

function showPhotographersModal() {
    toastSystem.showInfo('لیست کامل عکاسان در حال بارگذاری...');
}

function showLocationModal() {
    toastSystem.showInfo('اطلاعات بیشتر درباره مکان');
}

function showSaveModal() {
    toastSystem.showSuccess('مکان با موفقیت به علاقه‌مندی‌ها اضافه شد');
}

function showContactModal() {
    toastSystem.showSuccess('درخواست مشاوره با موفقیت ثبت شد');
}

function showPrivacyModal() {
    toastSystem.showInfo('صفحه حریم خصوصی به زودی اضافه خواهد شد');
}

function showTermsModal() {
    toastSystem.showInfo('صفحه قوانین و مقررات به زودی اضافه خواهد شد');
}

function showAllPhotographers() {
    toastSystem.showInfo('در حال بارگذاری لیست کامل عکاسان...');
}

// Form Handlers
document.addEventListener('DOMContentLoaded', function() {
    // Login Form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            toastSystem.showSuccess('ورود با موفقیت انجام شد');
            const modal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
            modal.hide();
        });
    }
    
    // Booking Form
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            toastSystem.showSuccess('درخواست رزرو با موفقیت ثبت شد');
            const modal = bootstrap.Modal.getInstance(document.getElementById('bookingModal'));
            modal.hide();
        });
    }
    
    // Back to Top Button
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.style.display = 'flex';
            setTimeout(() => {
                backToTopBtn.style.opacity = '1';
            }, 10);
        } else {
            backToTopBtn.style.opacity = '0';
            setTimeout(() => {
                backToTopBtn.style.display = 'none';
            }, 300);
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});

// Helper Functions
function bookThisPhotographer(photographerId) {
    toastSystem.showSuccess(`درخواست رزرو برای عکاس ${photographerId} ثبت شد`);
    const modal = bootstrap.Modal.getInstance(document.getElementById('photographerModal'));
    modal.hide();
    showBookingModal();
}

function contactPhotographer(photographerId) {
    toastSystem.showSuccess(`درخواست تماس برای عکاس ${photographerId} ثبت شد`);
}

// Toast System Extension
ToastSystem.prototype.showInfo = function(message) {
    const toastEl = document.createElement('div');
    toastEl.className = 'toast';
    toastEl.innerHTML = `
        <div class="toast-header bg-info text-white">
            <i class="fas fa-info-circle me-2"></i>
            <strong class="me-auto">اطلاع</strong>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="toast"></button>
        </div>
        <div class="toast-body">${message}</div>
    `;
    
    this.container.appendChild(toastEl);
    
    const toast = new bootstrap.Toast(toastEl, { delay: 3000 });
    toast.show();
    
    toastEl.addEventListener('hidden.bs.toast', () => {
        toastEl.remove();
    });
};

// Demo Data Initialization
document.addEventListener('DOMContentLoaded', function() {
    // Simulate loading
    setTimeout(() => {
        toastSystem.showSuccess('صفحه با موفقیت بارگذاری شد');
    }, 1000);
});