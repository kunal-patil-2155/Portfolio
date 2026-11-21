import { projects } from '../data/projects.js';
import { openModal, getSafeUrl } from './modal.js';

let projectObserver = null;

function escapeHtml(unsafe) {
    if (typeof unsafe !== 'string') return '';
    return unsafe
         .replace(/&/g, "&amp;")
         .replace(/</g, "&lt;")
         .replace(/>/g, "&gt;")
         .replace(/"/g, "&quot;")
         .replace(/'/g, "&#039;");
}

function getProjectIdentityGraphic(id, title) {
    if (id === 'imperialstay') {
        return `
            <div class="project-identity-panel identity-imperialstay">
                <div class="identity-ambient-glow"></div>
                <div class="identity-grid-lines"></div>
                <div class="identity-content">
                    <div class="identity-badge mono">HOSPITALITY // ERP</div>
                    <div class="identity-symbol">IS</div>
                    <div class="identity-title">${escapeHtml(title)}</div>
                    <div class="identity-telemetry mono">REACT 18 &bull; VITE &bull; NODE &bull; MONGO &bull; JWT</div>
                    <div class="identity-watermark mono">PREVIEW COMING SOON // VERIFIED CODEBASE</div>
                </div>
            </div>
        `;
    } else if (id === 'ledgexia') {
        return `
            <div class="project-identity-panel identity-ledgexia">
                <div class="identity-ambient-glow"></div>
                <div class="identity-grid-lines"></div>
                <div class="identity-content">
                    <div class="identity-badge mono">FINTECH // LOCAL-FIRST PWA</div>
                    <div class="identity-symbol">LX</div>
                    <div class="identity-title">${escapeHtml(title)}</div>
                    <div class="identity-telemetry mono">INDEXEDDB &bull; SERVICE WORKER &bull; VANILLA ESM</div>
                    <div class="identity-watermark mono">PREVIEW COMING SOON // VERIFIED CODEBASE</div>
                </div>
            </div>
        `;
    } else {
        return `
            <div class="project-identity-panel identity-coaching">
                <div class="identity-ambient-glow"></div>
                <div class="identity-grid-lines"></div>
                <div class="identity-content">
                    <div class="identity-badge mono">ACADEMIC // BCA FIELD PROJECT</div>
                    <div class="identity-symbol">SCC</div>
                    <div class="identity-title">${escapeHtml(title)}</div>
                    <div class="identity-telemetry mono">AGRAWAL CLASSES &bull; FIRESTORE &bull; AUTH</div>
                    <div class="identity-watermark mono">PREVIEW COMING SOON // VERIFIED CODEBASE</div>
                </div>
            </div>
        `;
    }
}

export function renderProjects(filter = 'ALL') {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    grid.innerHTML = '';
    
    let filteredProjects = projects;
    if (filter !== 'ALL') {
        filteredProjects = projects.filter(p => {
            const cat = (p.category || '').toUpperCase();
            if (filter === 'ENTERPRISE' && (cat.includes('HOSPITALITY') || cat.includes('ENTERPRISE') || cat.includes('SYSTEM'))) return true;
            if (filter === 'FINTECH' && (cat.includes('FINANCE') || cat.includes('FINTECH'))) return true;
            if (filter === 'FIELD PROJECT' && (cat.includes('FIELD PROJECT') || cat.includes('EDUCATION'))) return true;
            return false;
        });
    }

    if (filteredProjects.length === 0) {
        grid.innerHTML = `<div class="project-empty-state"><p class="mono text-muted">No projects found for this category.</p></div>`;
        return;
    }

    filteredProjects.forEach((project, index) => {
        const num = String(index + 1).padStart(2, '0');
        const hasImage = project.image && project.image.trim() !== '';
        const identityGraphic = getProjectIdentityGraphic(project.id, project.title);
        
        let mediaHtml = '';
        if (hasImage) {
            mediaHtml = `
                <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)} preview" loading="lazy" decoding="async" class="project-img" />
                <div class="project-fallback-wrapper" style="display:none;">
                    ${identityGraphic}
                </div>
            `;
        } else {
            mediaHtml = identityGraphic;
        }

        const card = document.createElement('article');
        card.className = `project-showcase-panel project-panel-${project.id} reveal`;
        card.setAttribute('data-project-id', project.id);
        
        // Build feature highlights (up to 3)
        const featureItems = (project.features || []).slice(0, 3).map(f => `
            <li class="project-feature-item">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <span>${escapeHtml(f)}</span>
            </li>
        `).join('');

        const safeLive = getSafeUrl(project.live);
        const safeGithub = getSafeUrl(project.github);

        card.innerHTML = `
            <div class="project-showcase-grid">
                <div class="project-visual-column">
                    <div class="project-visual-frame">
                        ${mediaHtml}
                    </div>
                </div>
                
                <div class="project-details-column">
                    <div class="project-header-meta">
                        <span class="project-index-num mono text-accent">${num}</span>
                        <div class="project-category-wrapper">
                            <span class="project-category-tag mono">${escapeHtml(project.category)}</span>
                            <span class="project-status-pill mono status-pill-${project.id}">${escapeHtml(project.status)}</span>
                        </div>
                    </div>
                    
                    <h3 class="project-display-title">${escapeHtml(project.title)}</h3>
                    <p class="project-display-tagline text-accent">${escapeHtml(project.tagline)}</p>
                    <p class="project-display-desc">${escapeHtml(project.shortDescription)}</p>
                    
                    <div class="project-features-block">
                        <h4 class="mono text-muted text-xs uppercase mb-2">Key Implementation Highlights</h4>
                        <ul class="project-feature-list">
                            ${featureItems}
                        </ul>
                    </div>
                    
                    <div class="project-tech-stack">
                        ${(project.technologies || []).map(t => `<span class="tech-badge mono">${escapeHtml(t)}</span>`).join('')}
                    </div>
                    
                    <div class="project-action-row">
                        <button class="btn btn-primary btn-case-study" data-id="${escapeHtml(project.id)}">
                            <span>Read Architecture Case Study</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                        </button>
                        
                        <div class="project-external-links">
                            ${safeLive ? `
                                <a href="${safeLive}" target="_blank" rel="noopener noreferrer" class="link-action" title="View Live Demo">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                                    <span>Demo</span>
                                </a>
                            ` : `
                                <span class="link-action-disabled" title="Live demo will be published once deployed">
                                    <span class="status-dot status-learning"></span>
                                    <span>Demo in Dev</span>
                                </span>
                            `}
                            
                            ${safeGithub ? `
                                <a href="${safeGithub}" target="_blank" rel="noopener noreferrer" class="link-action" title="View Repository">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                                    <span>Repo</span>
                                </a>
                            ` : `
                                <span class="link-action-disabled" title="Repository access will be linked upon public release">
                                    <span class="status-dot status-academic"></span>
                                    <span>Internal Repo</span>
                                </span>
                            `}
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        grid.appendChild(card);
        
        if (hasImage) {
            const imgEl = card.querySelector('.project-img');
            const fallbackEl = card.querySelector('.project-fallback-wrapper');
            if (imgEl && fallbackEl) {
                imgEl.addEventListener('error', () => {
                    imgEl.style.display = 'none';
                    fallbackEl.style.display = 'block';
                });
            }
        }
    });

    // Attach case study modal events
    document.querySelectorAll('.btn-case-study').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.currentTarget.getAttribute('data-id');
            const project = projects.find(p => p.id === id);
            if (project) {
                openModal(project);
            }
        });
    });
    
    // Scroll reveal observation
    if (!projectObserver) {
        projectObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.05,
            rootMargin: "0px 0px -40px 0px"
        });
    } else {
        projectObserver.disconnect();
    }

    document.querySelectorAll('.project-showcase-panel').forEach((el, i) => {
        el.style.transitionDelay = `${(i % 2) * 0.15}s`;
        projectObserver.observe(el);
    });
}
