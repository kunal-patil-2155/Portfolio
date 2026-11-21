export function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const root = document.documentElement;
    let themeMeta = document.querySelector('meta[name="theme-color"]');
    
    if (!themeMeta) {
        themeMeta = document.createElement('meta');
        themeMeta.name = 'theme-color';
        document.head.appendChild(themeMeta);
    }
    
    const THEMES = ['dark', 'light', 'system'];
    
    // Check local storage safely
    let savedTheme = 'system';
    try {
        savedTheme = localStorage.getItem('theme') || 'system';
    } catch (e) {
        // Storage restricted
    }
    
    if (!THEMES.includes(savedTheme)) savedTheme = 'system';
    let currentTheme = savedTheme;
    
    function applyTheme(theme) {
        let activeTheme = theme;
        if (theme === 'system') {
            activeTheme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
        }
        root.setAttribute('data-theme', activeTheme);
        themeMeta.setAttribute('content', activeTheme === 'light' ? '#f8f9fa' : '#0a0a0a');
        updateIcon(theme);
    }
    
    // Apply initial theme
    applyTheme(currentTheme);

    // Watch for system preference changes
    window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
        if (currentTheme === 'system') {
            const active = e.matches ? 'light' : 'dark';
            root.setAttribute('data-theme', active);
            themeMeta.setAttribute('content', active === 'light' ? '#f8f9fa' : '#0a0a0a');
        }
    });

    // Toggle event
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isSystemLight = window.matchMedia('(prefers-color-scheme: light)').matches;
            
            // Seamless first-click: toggle to opposite of current visual appearance
            if (currentTheme === 'system') {
                currentTheme = isSystemLight ? 'dark' : 'light';
            } else if (currentTheme === 'light') {
                currentTheme = isSystemLight ? 'system' : 'dark';
            } else {
                currentTheme = isSystemLight ? 'light' : 'system';
            }
            
            try {
                localStorage.setItem('theme', currentTheme);
            } catch (e) {}
            
            applyTheme(currentTheme);
        });
    }

    function updateIcon(theme) {
        if (!themeToggle) return;
        const activeTheme = root.getAttribute('data-theme') || theme;
        themeToggle.title = `Theme: ${theme.charAt(0).toUpperCase() + theme.slice(1)}`;
        themeToggle.setAttribute('aria-label', `Color theme: ${theme} (active: ${activeTheme}). Click to switch.`);
        
        if (theme === 'dark') {
            themeToggle.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>';
        } else if (theme === 'light') {
            themeToggle.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>';
        } else {
            // System icon
            themeToggle.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>';
        }
    }
}
