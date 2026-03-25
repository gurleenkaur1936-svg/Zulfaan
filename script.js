/* ============================================
   ZULFAAN – script.js
   Scroll animations, navbar, interactions
   ============================================ */

// ── Page Transition ───────────────────────
const overlay = document.getElementById('page-transition');

/** Animate overlay out after page load */
window.addEventListener('DOMContentLoaded', () => {
    if (overlay) {
        overlay.style.transition = 'transform .55s cubic-bezier(.77,0,.18,1)';
        overlay.style.transform = 'translateY(-100%)';
        setTimeout(() => { overlay.style.display = 'none'; }, 600);
    }
    setActiveLink();
    initScrollAnimations();
    initNavbar();
    initHamburger();
    initCounters();
});

/** Animate overlay in before navigation */
document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    // Skip external, anchor, and mailto links
    if (!href || href.startsWith('#') || href.startsWith('mailto') || href.startsWith('tel') || href.startsWith('http')) return;

    link.addEventListener('click', e => {
        e.preventDefault();
        if (overlay) {
            overlay.style.display = 'block';
            overlay.style.transition = 'transform .45s cubic-bezier(.77,0,.18,1)';
            overlay.style.transform = 'translateY(0)';
            setTimeout(() => { window.location.href = href; }, 500);
        } else {
            window.location.href = href;
        }
    });
});

// ── Active Nav Link ───────────────────────
function setActiveLink() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
        const aPath = a.getAttribute('href');
        if (aPath === path || (path === '' && aPath === 'index.html')) {
            a.classList.add('active');
        }
    });
}

// ── Navbar Scroll Effect ──────────────────
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 30);
    }, { passive: true });
}

// ── Hamburger Menu ────────────────────────
function initHamburger() {
    const hamburger = document.querySelector('.hamburger');
    const mobileNav = document.querySelector('.mobile-nav');
    if (!hamburger || !mobileNav) return;

    hamburger.addEventListener('click', () => {
        const isOpen = hamburger.classList.toggle('open');
        mobileNav.classList.toggle('open', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on link click
    mobileNav.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            hamburger.classList.remove('open');
            mobileNav.classList.remove('open');
            document.body.style.overflow = '';
        });
    });
}

// ── Scroll Animations (IntersectionObserver) ──
function initScrollAnimations() {
    const animatedEls = document.querySelectorAll('.fade-up, .fade-in, .slide-left, .slide-right');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    animatedEls.forEach(el => observer.observe(el));
}

// ── Counter Animation ─────────────────────
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    const dur = 1800;
    const start = performance.now();

    function step(now) {
        const progress = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        el.textContent = Math.floor(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
}

// ── Contact Form ──────────────────────────
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', e => {
        e.preventDefault();
        const btn = contactForm.querySelector('.btn-primary');
        const original = btn.textContent;
        btn.textContent = '✓ Message Sent!';
        btn.style.background = 'linear-gradient(135deg,#7db87d,#4a8a4a)';
        setTimeout(() => {
            btn.textContent = original;
            btn.style.background = '';
            contactForm.reset();
        }, 3000);
    });
}

// ── Newsletter Form ───────────────────────
const nlForm = document.getElementById('nlForm');
if (nlForm) {
    nlForm.addEventListener('submit', e => {
        e.preventDefault();
        const btn = nlForm.querySelector('.btn-primary');
        btn.textContent = '✓ Subscribed!';
        setTimeout(() => { btn.textContent = 'Subscribe'; nlForm.reset(); }, 3000);
    });
}

// ── Smooth Scroll for anchor links ───────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});
