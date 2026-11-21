export function initNavigation() {
    const header = document.querySelector('header');
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links .nav-link');

    // Header scroll background effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Inert helper for mobile drawer background isolation
    function setDrawerInert(isDrawerOpen) {
        const backgroundElements = [
            document.getElementById('main-content'),
            document.getElementById('site-footer'),
            document.querySelector('.brand-monogram')
        ];
        backgroundElements.forEach(el => {
            if (!el) return;
            if (isDrawerOpen) {
                el.setAttribute('inert', '');
            } else {
                el.removeAttribute('inert');
            }
        });
    }

    // Mobile Menu Toggle
    if (mobileBtn && navLinks) {
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileBtn.addEventListener('click', () => {
            const isActive = mobileBtn.classList.toggle('active');
            navLinks.classList.toggle('active');
            mobileBtn.setAttribute('aria-expanded', isActive.toString());
            document.body.style.overflow = isActive ? 'hidden' : '';
            setDrawerInert(isActive);
            
            if (isActive && links.length > 0) {
                setTimeout(() => links[0].focus(), 50);
            }
        });
    }

    // Close mobile menu
    function closeMobileMenu() {
        if (navLinks && navLinks.classList.contains('active')) {
            mobileBtn.classList.remove('active');
            navLinks.classList.remove('active');
            mobileBtn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
            setDrawerInert(false);
        }
    }

    links.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', (e) => {
        if (!navLinks || !navLinks.classList.contains('active')) return;

        if (e.key === 'Escape') {
            closeMobileMenu();
            if (mobileBtn) mobileBtn.focus();
            return;
        }

        // Focus trap for mobile navigation drawer
        if (e.key === 'Tab') {
            const focusableSelectors = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
            const drawerFocusables = Array.from(navLinks.querySelectorAll(focusableSelectors))
                .filter(el => el.offsetParent !== null && !el.disabled);
            if (mobileBtn && !mobileBtn.disabled) {
                drawerFocusables.push(mobileBtn);
            }

            if (drawerFocusables.length === 0) return;

            const first = drawerFocusables[0];
            const last = drawerFocusables[drawerFocusables.length - 1];

            if (e.shiftKey) {
                if (document.activeElement === first) {
                    last.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === last) {
                    first.focus();
                    e.preventDefault();
                }
            }
        }
    });

    // Handle viewport resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navLinks && navLinks.classList.contains('active')) {
            closeMobileMenu();
        }
    });

    // Intersection Observer for active section link state
    const sections = document.querySelectorAll('section[id]');
    let activeSections = new Set();

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                activeSections.add(entry.target);
            } else {
                activeSections.delete(entry.target);
            }
        });

        let primarySection = null;
        let minTop = Infinity;

        activeSections.forEach(sec => {
            const rect = sec.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                if (Math.abs(rect.top) < minTop) {
                    minTop = Math.abs(rect.top);
                    primarySection = sec;
                }
            }
        });

        if (primarySection) {
            const id = primarySection.getAttribute('id');
            document.querySelectorAll('.nav-links .nav-link').forEach(link => {
                link.classList.remove('active');
                link.removeAttribute('aria-current');
                const href = link.getAttribute('href');
                if (href === `#${id}` || (id === 'work' && href === '#projects') || (id === 'projects' && href === '#work')) {
                    link.classList.add('active');
                    link.setAttribute('aria-current', 'true');
                }
            });
        }
    }, { threshold: [0, 0.15, 0.5, 0.8], rootMargin: "-10% 0px -10% 0px" });

    sections.forEach(section => observer.observe(section));
}
