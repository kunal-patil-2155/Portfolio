let activeTrigger = null;
let previousBodyOverflow = '';
let previousInertElements = new Map();

function setMainInert(isInert) {
    const elements = document.querySelectorAll('header, main, footer');
    if (isInert) {
        elements.forEach(el => {
            if (!el.hasAttribute('inert')) {
                previousInertElements.set(el, false);
                el.setAttribute('inert', '');
            } else {
                previousInertElements.set(el, true);
            }
        });
    } else {
        elements.forEach(el => {
            const wasInert = previousInertElements.get(el);
            if (wasInert === false) {
                el.removeAttribute('inert');
            }
        });
        previousInertElements.clear();
    }
}

export function closeModal() {
    const overlay = document.querySelector('.modal-overlay');
    if (!overlay) return;
    
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = previousBodyOverflow;
    
    setMainInert(false);
    
    if (activeTrigger) {
        activeTrigger.focus();
        activeTrigger = null;
    }
}

function handleKeyDown(e) {
    const overlay = document.querySelector('.modal-overlay');
    const dialog = document.querySelector('.modal-dialog');
    if (!overlay || !overlay.classList.contains('active')) return;

    if (e.key === 'Escape') {
        closeModal();
        return;
    }

    // Focus trap
    if (e.key === 'Tab') {
        const focusableSelectors = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
        const focusableElements = Array.from(dialog.querySelectorAll(focusableSelectors)).filter(el => {
            return !el.disabled && !el.hasAttribute('disabled') && !el.getAttribute('aria-hidden') && 
                   el.offsetParent !== null;
        });
        
        if (focusableElements.length === 0) return;

        const first = focusableElements[0];
        const last = focusableElements[focusableElements.length - 1];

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
}

export function initModal() {
    const overlay = document.querySelector('.modal-overlay');
    const closeBtn = document.querySelector('.modal-close');

    if (!overlay) return;

    closeBtn?.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeModal();
        }
    });

    document.addEventListener('keydown', handleKeyDown);
}

function escapeHtml(unsafe) {
    if (typeof unsafe !== 'string') return '';
    return unsafe
         .replace(/&/g, "&amp;")
         .replace(/</g, "&lt;")
         .replace(/>/g, "&gt;")
         .replace(/"/g, "&quot;")
         .replace(/'/g, "&#039;");
}

export function getSafeUrl(url) {
    if (!url || typeof url !== 'string' || url === '#') return null;
    try {
        const parsed = new URL(url.trim());
        if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
            return parsed.href;
        }
    } catch (e) {
        // Invalid URL
    }
    return null;
}

export function openModal(project) {
    const overlay = document.querySelector('.modal-overlay');
    const content = document.getElementById('modal-dynamic-content');
    if (!overlay || !content) return;

    let csHtml = '';
    const cs = project.caseStudy || {};
    
    const sections = [
        { title: 'Project Overview', text: cs.overview },
        { title: 'Problem Analysis', text: cs.problem },
        { title: 'Architectural Concept', text: cs.concept },
        { title: 'Technical Solution', text: cs.solution },
        { title: 'System Architecture', text: cs.architecture },
        { title: 'UI / UX Design Decisions', text: cs.uiux },
        { title: 'Engineering & Development', text: cs.development },
        { title: 'Technical Challenges', text: cs.challenges },
        { title: 'Engineering Solutions', text: cs.solutions },
        { title: 'Testing & Verification', text: cs.testing },
        { title: 'Verified Technology Inventory', text: cs.technologies },
        { title: 'Future Improvements & Roadmap', text: cs.future }
    ];

    sections.forEach((sec, i) => {
        if (sec.text) {
            const num = String(i + 1).padStart(2, '0');
            csHtml += `
                <div class="cs-section">
                    <h4 class="mono text-accent text-xs mb-1">${num} // ${escapeHtml(sec.title)}</h4>
                    <p>${escapeHtml(sec.text)}</p>
                </div>
            `;
        }
    });

    const hasImage = project.image && project.image.trim() !== '';
    const hasGallery = Array.isArray(project.gallery) && project.gallery.length > 0;
    const initialTitle = hasGallery ? project.gallery[0].title : project.title;
    const initialSrc = hasGallery ? project.gallery[0].src : (project.image || '');

    let imageHtml = '';
    if (hasImage || hasGallery) {
        imageHtml = `
            <img src="${escapeHtml(initialSrc)}" alt="${escapeHtml(initialTitle)} screenshot" loading="lazy" decoding="async" class="modal-project-img" />
            <div class="modal-img-placeholder" style="display:none;">
                <span class="mono">${escapeHtml(project.title)} // Architectural Dossier</span>
            </div>
        `;
    } else {
        imageHtml = `
            <div class="modal-img-placeholder">
                <span class="mono">${escapeHtml(project.title)} // Architectural Dossier</span>
            </div>
        `;
    }

    let galleryHtml = '';
    if (hasGallery) {
        galleryHtml = `
            <div class="modal-gallery-section" aria-label="Project Screenshot Gallery">
                <div class="modal-gallery-header">
                    <span class="mono text-xs text-muted uppercase">Architecture Views (<span class="text-accent">${project.gallery.length} Verified Screenshots</span>)</span>
                    <span class="mono text-xs text-accent modal-gallery-status">
                        <span id="modal-gallery-active-count">1 / ${project.gallery.length}</span>: <span id="modal-gallery-active-caption">${escapeHtml(project.gallery[0].title)}</span>
                    </span>
                </div>
                <div class="modal-gallery-track" role="region" aria-label="Screenshots Carousel" tabindex="0">
                    ${project.gallery.map((item, idx) => `
                        <button type="button" 
                                class="modal-gallery-thumb ${idx === 0 ? 'active' : ''}" 
                                data-index="${idx}" 
                                data-src="${escapeHtml(item.src)}" 
                                data-title="${escapeHtml(item.title)}"
                                aria-label="View screenshot ${idx + 1}: ${escapeHtml(item.title)}"
                                aria-current="${idx === 0 ? 'true' : 'false'}">
                            <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)} thumbnail" loading="lazy" decoding="async" />
                            <span class="thumb-index mono">${idx + 1}</span>
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
    }

    const safeLive = getSafeUrl(project.live);
    const safeGithub = getSafeUrl(project.github);

    content.innerHTML = `
        <div class="modal-header">
            <div class="modal-meta-row">
                <span class="tag mono">${escapeHtml(project.category)}</span>
                <span class="tag mono text-accent">${escapeHtml(project.status)}</span>
            </div>
            <h2 id="modal-title" class="modal-title">${escapeHtml(project.title)}</h2>
            <p class="modal-subtitle">${escapeHtml(project.tagline)}</p>
        </div>
        
        <div class="modal-hero-img-wrapper">
             ${imageHtml}
        </div>

        ${galleryHtml}

        <div class="modal-layout">
            <div class="modal-main">
                ${csHtml}
            </div>
            <div class="modal-sidebar">
                <div class="modal-sidebar-sticky">
                    <div class="modal-sidebar-block">
                        <h4 class="mono text-muted modal-sidebar-title">Category</h4>
                        <p class="text-sm font-medium">${escapeHtml(project.category)}</p>
                    </div>
                    <div class="modal-sidebar-block">
                        <h4 class="mono text-muted modal-sidebar-title">Development Status</h4>
                        <p class="text-sm font-medium text-accent">${escapeHtml(project.status)}</p>
                    </div>
                    <div class="modal-sidebar-block">
                        <h4 class="mono text-muted modal-sidebar-title">Verified Core Technologies</h4>
                        <div class="flex-wrap-gap-xs">
                            ${(project.technologies || []).map(t => `<span class="tech-badge mono">${escapeHtml(t)}</span>`).join('')}
                        </div>
                    </div>
                    
                    ${(project.features && project.features.length) ? `
                    <div class="modal-sidebar-block">
                        <h4 class="mono text-muted modal-sidebar-title">Key Feature Matrix</h4>
                        <ul class="modal-feature-list">
                            ${project.features.map(f => `<li>${escapeHtml(f)}</li>`).join('')}
                        </ul>
                    </div>
                    ` : ''}
                    
                    <div class="modal-actions">
                        ${safeLive ? `
                            <a href="${safeLive}" target="_blank" rel="noopener noreferrer" class="btn btn-primary w-full">
                                View Live Demo
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                            </a>
                        ` : `
                            <span class="btn btn-primary w-full btn-disabled-action" aria-disabled="true">
                                <span class="status-dot status-learning"></span>
                                Live Demo: In Development
                            </span>
                        `}
                        
                        ${safeGithub ? `
                            <a href="${safeGithub}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary w-full">
                                View Repository
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                            </a>
                        ` : `
                            <span class="btn btn-secondary w-full btn-disabled-action" aria-disabled="true">
                                <span class="status-dot status-academic"></span>
                                Repository: Internal / Pending Release
                            </span>
                        `}
                    </div>
                </div>
            </div>
        </div>
    `;

    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    
    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    
    setMainInert(true);
    
    if (!activeTrigger) {
        activeTrigger = document.activeElement;
    }

    const modalContent = document.querySelector('.modal-content');
    if (modalContent) modalContent.scrollTop = 0;
    
    const closeBtn = document.querySelector('.modal-close');
    if (closeBtn) {
        setTimeout(() => closeBtn.focus(), 50); 
    }
    
    if (hasImage || hasGallery) {
        const imgEl = content.querySelector('.modal-project-img');
        const placeholderEl = content.querySelector('.modal-img-placeholder');
        if (imgEl && placeholderEl) {
            imgEl.addEventListener('error', () => {
                imgEl.style.display = 'none';
                placeholderEl.style.display = 'flex';
            });
            imgEl.addEventListener('load', () => {
                imgEl.style.display = 'block';
                if (placeholderEl) placeholderEl.style.display = 'none';
            });
        }
    }

    if (hasGallery) {
        const thumbs = Array.from(content.querySelectorAll('.modal-gallery-thumb'));
        const heroImg = content.querySelector('.modal-project-img');
        const captionEl = document.getElementById('modal-gallery-active-caption');
        const countEl = document.getElementById('modal-gallery-active-count');

        function selectThumb(index) {
            if (index < 0 || index >= thumbs.length) return;
            thumbs.forEach((th, i) => {
                if (i === index) {
                    th.classList.add('active');
                    th.setAttribute('aria-current', 'true');
                    th.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                } else {
                    th.classList.remove('active');
                    th.setAttribute('aria-current', 'false');
                }
            });
            const selected = thumbs[index];
            const newSrc = selected.getAttribute('data-src');
            const newTitle = selected.getAttribute('data-title');
            if (heroImg && newSrc) {
                heroImg.src = newSrc;
                heroImg.alt = `${newTitle} screenshot`;
            }
            if (captionEl) {
                captionEl.textContent = newTitle;
            }
            if (countEl) {
                countEl.textContent = `${index + 1} / ${thumbs.length}`;
            }
        }

        thumbs.forEach((thumb, index) => {
            thumb.addEventListener('click', () => {
                selectThumb(index);
            });
            thumb.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    const next = (index + 1) % thumbs.length;
                    thumbs[next].focus();
                    selectThumb(next);
                } else if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    const prev = (index - 1 + thumbs.length) % thumbs.length;
                    thumbs[prev].focus();
                    selectThumb(prev);
                }
            });
        });
    }
}
