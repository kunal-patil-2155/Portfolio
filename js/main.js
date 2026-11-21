import { initTheme } from './theme.js';
import { initNavigation } from './navigation.js';
import { renderProjects } from './projects.js';
import { initFilters } from './filters.js';
import { initModal } from './modal.js';
import { renderSkills } from './skills-render.js';
import { initContactForm } from './contact.js';
import { siteConfig } from '../data/site.js';

document.addEventListener('DOMContentLoaded', () => {
    // Progressive enhancement flag
    document.documentElement.classList.add('js-enabled');

    // Populate site config
    const updateSocials = (platform, url) => {
        const links = document.querySelectorAll(`a[data-social="${platform}"]`);
        const containers = document.querySelectorAll(`li[data-social-container="${platform}"]`);
        
        if (url && url.trim() !== '') {
            links.forEach(link => {
                link.href = platform === 'email' ? `mailto:${url}` : url;
                if (platform === 'resume') {
                    link.textContent = 'RESUME';
                    link.target = '_blank';
                    link.rel = 'noopener noreferrer';
                    link.style.cursor = '';
                    link.style.opacity = '';
                    link.removeAttribute('title');
                }
                link.style.display = '';
            });
            containers.forEach(c => c.style.display = '');
        } else if (platform === 'resume') {
            links.forEach(link => {
                link.removeAttribute('href');
                link.removeAttribute('target');
                link.style.cursor = 'not-allowed';
                link.style.opacity = '0.5';
                link.title = 'Resume unavailable at this time';
                link.textContent = 'RESUME (SOON)';
            });
        }
    };

    updateSocials('github', siteConfig.github);
    updateSocials('linkedin', siteConfig.linkedin);
    updateSocials('email', siteConfig.email);
    updateSocials('resume', siteConfig.resume);

    // Update canonical/OG URLs if siteUrl is configured
    if (siteConfig.siteUrl && siteConfig.siteUrl.trim() !== '') {
        const ogUrl = document.querySelector('meta[property="og:url"]');
        if (ogUrl) ogUrl.setAttribute('content', siteConfig.siteUrl);
    }

    // Initialize Core Systems
    initTheme();
    initNavigation();
    initModal();
    
    // Render Content
    renderProjects('ALL');
    renderSkills();
    initFilters();
    
    // Forms
    initContactForm();

    // Scroll Reveal Animation Initialization
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));
});
