document.querySelectorAll('.sidebar-menu a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

document.querySelectorAll('a[href^="tel:"]').forEach(phoneLink => {
    phoneLink.addEventListener('click', function(e) {
        if (!confirm('📞 Позвонить по номеру?')) {
            e.preventDefault();
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const footer = document.querySelector('.main-footer');
    if (footer) {
        const currentYear = new Date().getFullYear();
        footer.innerHTML = footer.innerHTML.replace('2024', currentYear);
    }
});

document.querySelectorAll('.contact-btn, .review-btn').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05) translateY(-3px)';
        this.style.transition = 'all 0.3s cubic-bezier(0.2, 0.9, 0.4, 1.1)';
    });
    btn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) translateY(0)';
    });
});

const fadeElements = document.querySelectorAll('.services-list li, .price-factors li, .faq-item p');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

fadeElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.5s ease-out';
    observer.observe(el);
});

const headers = document.querySelectorAll('.content h2');
headers.forEach((header, index) => {
    header.style.opacity = '0';
    header.style.transform = 'translateX(-20px)';
    header.style.transition = `all 0.4s ease-out ${index * 0.1}s`;
    
    const headerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }
        });
    });
    
    headerObserver.observe(header);
});

const serviceItems = document.querySelectorAll('.services-list li');
serviceItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateX(10px)';
        this.style.transition = 'all 0.2s';
    });
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateX(0)';
    });
});

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.sidebar-menu a');

window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;
        if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href').substring(1);
        if (href === current) {
            link.classList.add('active');
            link.style.background = 'rgba(255, 255, 255, 0.25)';
            link.style.transform = 'translateX(5px)';
        } else {
            link.style.background = '';
            link.style.transform = '';
        }
    });
});

console.log('%c✨ BelaRuka загружен! ✨', 'color: #ffd966; font-size: 16px; font-weight: bold;');