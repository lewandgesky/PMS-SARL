/* ═══════════════════════════════════════════
   PMS C&S SARL — Main Script v3
   Premium Animations & Interactions
   ═══════════════════════════════════════════ */

(function () {
    'use strict';

    // ─── THEME TOGGLE ───
    const themeToggleBtn = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'light';

    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        if (themeToggleBtn) themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        if (themeToggleBtn) themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            let theme = document.documentElement.getAttribute('data-theme') || 'light';
            if (theme === 'dark') {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
            }
        });
    }

    // ─── HEADER SCROLL EFFECT ───
    const header = document.getElementById('main-header');
    if (header) {
        let lastScroll = 0;
        window.addEventListener('scroll', () => {
            const y = window.scrollY;
            header.classList.toggle('scrolled', y > 50);
            lastScroll = y;
        }, { passive: true });
    }

    // ─── MOBILE MENU ───
    const menu = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');
    if (menu && navLinks) {
        menu.addEventListener('click', () => {
            menu.classList.toggle('is-active');
            navLinks.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });
        document.querySelectorAll('#nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.remove('is-active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ─── REVEAL ON SCROLL ───
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('visible'), i * 80);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // ─── ANIMATED COUNTERS ───
    function animateCounter(el) {
        const target = +el.getAttribute('data-target');
        const isPercent = el.getAttribute('data-type') === 'percent';
        const duration = 2000;
        const start = performance.now();

        function easeOutQuart(t) { return 1 - Math.pow(1 - t, 4); }

        function step(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const value = Math.round(easeOutQuart(progress) * target);

            el.textContent = isPercent ? `${value}%` : `+${value}`;

            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                el.textContent = isPercent ? `${target}%` : `+${target}`;
            }
        }
        requestAnimationFrame(step);
    }

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.counter').forEach(c => counterObserver.observe(c));

    // ─── HERO SLIDER (Text rotation) ───
    const sliderData = [
        {
            title: 'Propulsez la Performance de votre Entreprise',
            text: "Cabinet spécialisé dans le conseil, l'expertise et l'accompagnement des entreprises en matière de gestion, de finance et de performance organisationnelle."
        },
        {
            title: 'Un Professionnalisme à toute épreuve',
            text: "Accompagnement des entreprises de divers secteurs grâce à une approche personnalisée, pragmatique et orientée résultats."
        },
        {
            title: 'Solutions & Services sur mesure',
            text: "Contactez-nous dès aujourd'hui pour structurer et booster la performance de votre entreprise."
        }
    ];

    const heroTitle = document.querySelector('.hero-content h1');
    const heroText = document.querySelector('.hero-content > p:not(.section-label)');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;

    function updateHeroSlider() {
        if (!heroTitle || !heroText) return;
        const slide = sliderData[currentSlide];

        heroTitle.style.opacity = '0';
        heroTitle.style.transform = 'translateY(12px)';
        heroText.style.opacity = '0';

        setTimeout(() => {
            heroTitle.innerHTML = slide.title;
            heroText.textContent = slide.text;
            heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'translateY(0)';
            heroText.style.opacity = '1';
        }, 400);

        dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
        currentSlide = (currentSlide + 1) % sliderData.length;
    }

    if (heroTitle) {
        heroTitle.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        heroText.style.transition = 'opacity 0.4s ease';
        setInterval(updateHeroSlider, 6000);
    }

    // ─── DOT CLICK ───
    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            currentSlide = i;
            updateHeroSlider();
        });
    });

    // ─── ACCORDION (Career page) ───
    document.querySelectorAll('.job-header-bar').forEach(header => {
        header.addEventListener('click', () => {
            header.parentElement.classList.toggle('open');
        });
    });

    // ─── JOB EXPIRY CHECK ───
    document.querySelectorAll('.job-card[data-expiry]').forEach(card => {
        const expiry = new Date(card.getAttribute('data-expiry'));
        const status = card.querySelector('.job-status');
        const btn = card.querySelector('.btn-postuler');
        if (!isNaN(expiry) && expiry < new Date()) {
            card.classList.add('job-expired');
            if (status) { status.textContent = 'Expiré'; status.classList.remove('status-active'); status.classList.add('status-expired'); }
            if (btn) { btn.innerHTML = 'Clôturé <i class="fas fa-lock"></i>'; btn.style.pointerEvents = 'none'; btn.style.opacity = '0.4'; }
        } else {
            card.classList.remove('job-expired');
            if (status) { status.textContent = 'Actif'; status.classList.remove('status-expired'); status.classList.add('status-active'); }
            if (btn) { btn.innerHTML = 'Postuler <i class="fas fa-arrow-right"></i>'; btn.style.pointerEvents = 'auto'; btn.style.opacity = '1'; }
        }
    });

    // ─── PARALLAX GLOW ───
    const glows = document.querySelectorAll('.hero-glow');
    if (glows.length) {
        window.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 30;
            const y = (e.clientY / window.innerHeight - 0.5) * 30;
            glows.forEach((g, i) => {
                const factor = i === 0 ? 1 : -1;
                g.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
            });
        }, { passive: true });
    }

})();