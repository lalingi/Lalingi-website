// Sticky Header Scroll Effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Reveal on Scroll Animation
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.1
});

revealElements.forEach(el => revealObserver.observe(el));

// Language Toggle (Simulated)
const langToggle = document.querySelector('.lang-toggle');
let currentLang = 'AR';

langToggle.addEventListener('click', () => {
    if (currentLang === 'AR') {
        currentLang = 'EN';
        langToggle.textContent = 'AR';
        document.documentElement.dir = 'ltr';
        document.documentElement.lang = 'en';
        // In a real app, this would switch text content
    } else {
        currentLang = 'AR';
        langToggle.textContent = 'EN';
        document.documentElement.dir = 'rtl';
        document.documentElement.lang = 'ar';
    }
});

// Smooth Scroll for Nav Links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});
