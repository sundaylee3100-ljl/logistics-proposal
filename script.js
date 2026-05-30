/* ============================================================
   LogiSync — Interactive Features
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initMobileMenu();
    initLanguageToggle();
    initScrollAnimations();
    initCounterAnimations();
    initSmoothScroll();
    initLangPreview();
});

/* === NAVBAR === */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }, { passive: true });
}

/* === MOBILE MENU === */
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    if (!hamburger || !navLinks) return;

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
        document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('open');
            document.body.style.overflow = '';
        });
    });
}

/* === LANGUAGE TOGGLE === */
let currentLang = 'en';

function initLanguageToggle() {
    const toggle = document.getElementById('langToggle');
    if (!toggle) return;

    toggle.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'zh' : 'en';
        applyLanguage(currentLang);
    });
}

function applyLanguage(lang) {
    const elements = document.querySelectorAll('[data-en][data-zh]');
    elements.forEach(el => {
        const text = el.getAttribute(`data-${lang}`);
        if (text) {
            el.textContent = text;
        }
    });

    // Update html lang attribute
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

    // Update toggle visual state
    const toggle = document.getElementById('langToggle');
    if (toggle) {
        toggle.style.borderColor = lang === 'zh' ? 'var(--accent-warning)' : 'var(--accent-secondary)';
    }
}

/* === SCROLL ANIMATIONS === */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.05,
        rootMargin: '50px 0px 0px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to animate on scroll
    const animateElements = [
        ...document.querySelectorAll('.section-header'),
        ...document.querySelectorAll('.overview-card'),
        ...document.querySelectorAll('.arch-feature'),
        ...document.querySelectorAll('.module-card'),
        ...document.querySelectorAll('.workflow-step'),
        ...document.querySelectorAll('.tech-category'),
        ...document.querySelectorAll('.loc-card'),
        ...document.querySelectorAll('.whyus-card'),
        ...document.querySelectorAll('.milestone'),
        ...document.querySelectorAll('.gantt-row'),
        ...document.querySelectorAll('.cta-content')
    ];

    animateElements.forEach((el, index) => {
        // Check if element is already in viewport
        const rect = el.getBoundingClientRect();
        const inViewport = rect.top < window.innerHeight + 50;

        if (inViewport) {
            // Already visible — no animation needed
            el.classList.add('fade-in', 'visible');
        } else {
            // Below fold — add animation
            el.classList.add('fade-in', 'animate');
            const staggerClass = `stagger-${(index % 5) + 1}`;
            el.classList.add(staggerClass);
            observer.observe(el);
        }
    });

    // Also observe workflow steps
    document.querySelectorAll('.workflow-step').forEach(step => {
        const rect = step.getBoundingClientRect();
        if (rect.top >= window.innerHeight + 50) {
            step.classList.add('fade-in', 'animate');
            observer.observe(step);
        } else {
            step.classList.add('fade-in', 'visible');
        }
    });
}

/* === COUNTER ANIMATIONS === */
function initCounterAnimations() {
    const counters = document.querySelectorAll('.stat-number[data-count]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const duration = 1500;
    const start = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);

        element.textContent = current;

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

/* === SMOOTH SCROLL === */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* === LANGUAGE PREVIEW INTERACTION === */
function initLangPreview() {
    const enCard = document.getElementById('langPreviewEn');
    const zhCard = document.getElementById('langPreviewZh');

    if (!enCard || !zhCard) return;

    enCard.addEventListener('click', () => {
        enCard.classList.add('active');
        zhCard.classList.remove('active');
        if (currentLang !== 'en') {
            currentLang = 'en';
            applyLanguage('en');
        }
    });

    zhCard.addEventListener('click', () => {
        zhCard.classList.add('active');
        enCard.classList.remove('active');
        if (currentLang !== 'zh') {
            currentLang = 'zh';
            applyLanguage('zh');
        }
    });
}

/* === PARALLAX EFFECT (subtle) === */
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroGlows = document.querySelectorAll('.hero-glow');

    heroGlows.forEach((glow, index) => {
        const speed = 0.05 * (index + 1);
        glow.style.transform = `translateY(${scrolled * speed}px)`;
    });
}, { passive: true });

/* === ACTIVE NAV LINK HIGHLIGHTING === */
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${current}`) {
            link.style.color = 'var(--text-primary)';
        }
    });
}, { passive: true });
