import { skillDomains } from '../data/skills.js';

function escapeHtml(unsafe) {
    if (typeof unsafe !== 'string') return '';
    return unsafe
         .replace(/&/g, "&amp;")
         .replace(/</g, "&lt;")
         .replace(/>/g, "&gt;")
         .replace(/"/g, "&quot;")
         .replace(/'/g, "&#039;");
}

export function renderSkills() {
    const container = document.getElementById('skills-container');
    if (!container) return;

    container.innerHTML = '';

    skillDomains.forEach((domain, idx) => {
        const domainSection = document.createElement('div');
        domainSection.className = 'skill-domain-card reveal';
        
        const num = String(idx + 1).padStart(2, '0');

        let skillsHtml = '';
        domain.skills.forEach(skill => {
            const levelClass = skill.level || 'hands-on';
            skillsHtml += `
                <div class="skill-item-card">
                    <div class="skill-item-header">
                        <span class="skill-item-name">${escapeHtml(skill.name)}</span>
                        <span class="status-indicator status-${levelClass}">
                            <span class="status-dot"></span>
                            <span class="status-label">${escapeHtml(skill.classification)}</span>
                        </span>
                    </div>
                    <p class="skill-item-context">${escapeHtml(skill.context)}</p>
                    <div class="skill-item-meta">
                        <span class="skill-project-tag">${escapeHtml(skill.project)}</span>
                    </div>
                </div>
            `;
        });

        domainSection.innerHTML = `
            <div class="skill-domain-header">
                <div class="skill-domain-meta">
                    <span class="mono text-accent">${num}</span>
                    <h3 class="skill-domain-title">${escapeHtml(domain.title)}</h3>
                </div>
                <p class="skill-domain-desc">${escapeHtml(domain.description)}</p>
            </div>
            <div class="skill-items-grid">
                ${skillsHtml}
            </div>
        `;

        container.appendChild(domainSection);
    });
}
