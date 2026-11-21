import { renderProjects } from './projects.js';

export function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (!filterBtns || filterBtns.length === 0) return;
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-pressed', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');
            
            const filter = btn.getAttribute('data-filter') || 'ALL';
            renderProjects(filter);
        });
    });
}
