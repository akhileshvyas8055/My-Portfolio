/* 
========================================
   1. MENU SHOW / HIDE
========================================
*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close');

/* Validate if constant exists */
if(navToggle){
    navToggle.addEventListener('click', () =>{
        /* We add the class that was hidden in CSS */
        // Actually, my CSS strategy for mobile menu needs a 'show-menu' class on nav-menu
        document.querySelector('.nav-menu').classList.add('show-menu');
    });
}

/* Validate if constant exists */
if(navClose){
    navClose.addEventListener('click', () =>{
        document.querySelector('.nav-menu').classList.remove('show-menu');
    });
}

/* 
========================================
   2. REMOVE MENU MOBILE
========================================
*/
const navLink = document.querySelectorAll('.nav-link');

function linkAction(){
    const navMenu = document.querySelector('.nav-menu');
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show-menu');
}
navLink.forEach(n => n.addEventListener('click', linkAction));

/* 
========================================
   3. SCROLL SECTIONS ACTIVE LINK
========================================
*/
const sections = document.querySelectorAll('section[id]');

function scrollActive(){
    const scrollY = window.pageYOffset;

    sections.forEach(current =>{
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 50;
        sectionId = current.getAttribute('id');

        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
            document.querySelector('.nav-menu a[href*=' + sectionId + ']').classList.add('active-link');
        }else{
            document.querySelector('.nav-menu a[href*=' + sectionId + ']').classList.remove('active-link');
        }
    });
}
window.addEventListener('scroll', scrollActive);


/* 
========================================
   4. CHANGE BACKGROUND HEADER
========================================
*/
// Optional: If we want to add a shadow or change transparency on scroll
function scrollHeader(){
    const nav = document.querySelector('.header');
    // When the scroll is greater than 80 viewport height, add the scroll-header class
    if(this.scrollY >= 80) nav.classList.add('scroll-header'); else nav.classList.remove('scroll-header');
}
window.addEventListener('scroll', scrollHeader);

/* 
========================================
   5. SCROLL ANIMATION (FADE UP)
========================================
*/
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('show');
            observer.unobserve(entry.target); // Animates only once
        }
    });
}, observerOptions);

const fadeElements = document.querySelectorAll('.fade-up');
fadeElements.forEach(el => observer.observe(el));

/* 
========================================
   6. CONTACT FORM SUBMISSION TO WHATSAPP
========================================
*/
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        const timestamp = new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
        const whatsappNumber = "918949690598";
        
        // Format the message strictly with no leading spaces
        const whatsappMessage = `📩 *New Contact Form Submission*

👤 *Name:* ${name}
📧 *Email:* ${email}
📝 *Message:* ${message}
🕒 *Time:* ${timestamp}`;
        
        const encodedMessage = encodeURIComponent(whatsappMessage);
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
        
        window.open(whatsappUrl, '_blank');
        contactForm.reset();
    });
}

/* 
========================================
   7. CERTIFICATIONS – SWIPER SLIDER
========================================
*/
document.addEventListener('DOMContentLoaded', () => {
    if (typeof Swiper !== 'undefined') {
        const certSwiper = new Swiper('.cert-swiper', {
            // Loop & speed
            loop: true,
            speed: 700,

            // Default: 1 visible slide (mobile)
            slidesPerView: 1,
            spaceBetween: 24,

            // Responsive breakpoints
            breakpoints: {
                640: {
                    slidesPerView: 2,
                    spaceBetween: 24
                },
                1024: {
                    slidesPerView: 3,
                    spaceBetween: 32
                }
            },

            // Autoplay — pause on hover
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true
            },

            // Pagination dots
            pagination: {
                el: '.cert-pagination',
                clickable: true
            },

            // Arrows
            navigation: {
                nextEl: '.cert-next',
                prevEl: '.cert-prev'
            },

            // Touch / swipe on mobile
            grabCursor: true,

            // Smooth cubic slide effect
            effect: 'slide',
        });
    }
});

/* 
========================================
   8. CERTIFICATIONS – MODAL
========================================
*/
function openCertModal(imgSrc, title) {
    const modal    = document.getElementById('certModal');
    const modalImg = document.getElementById('certModalImg');
    const modalTtl = document.getElementById('certModalTitle');

    modalImg.src    = imgSrc;
    modalImg.alt    = title;
    modalTtl.textContent = title;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden'; // lock scroll
}

function closeCertModal() {
    const modal = document.getElementById('certModal');
    modal.classList.remove('open');
    document.body.style.overflow = ''; // unlock scroll
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCertModal();
});