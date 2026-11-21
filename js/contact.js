import { siteConfig } from '../data/site.js';
import { getSafeUrl } from './modal.js';

export function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const CONTACT_ENDPOINT = siteConfig.contactEndpoint; 

    const nameInput = form.querySelector('#name');
    const emailInput = form.querySelector('#email');
    const messageInput = form.querySelector('#message');
    const submitBtn = form.querySelector('button[type="submit"]');

    let msgArea = form.querySelector('.form-message');
    if (!msgArea) {
        msgArea = document.createElement('div');
        msgArea.className = 'form-message text-sm mt-4';
        msgArea.setAttribute('role', 'status');
        msgArea.setAttribute('aria-live', 'polite');
        form.appendChild(msgArea);
    }

    // Helper to set field error
    function setFieldError(input, errorText) {
        input.classList.add('form-control-error');
        input.setAttribute('aria-invalid', 'true');
        
        let errorEl = input.parentElement.querySelector('.field-error-text');
        if (!errorEl) {
            errorEl = document.createElement('span');
            errorEl.className = 'field-error-text';
            errorEl.id = `${input.id}-error`;
            input.setAttribute('aria-describedby', errorEl.id);
            input.parentElement.appendChild(errorEl);
        }
        errorEl.textContent = errorText;
    }

    // Helper to clear field error
    function clearFieldError(input) {
        input.classList.remove('form-control-error');
        input.removeAttribute('aria-invalid');
        input.removeAttribute('aria-describedby');
        const errorEl = input.parentElement.querySelector('.field-error-text');
        if (errorEl) {
            errorEl.remove();
        }
    }

    // Attach real-time clear on input
    [nameInput, emailInput, messageInput].forEach(input => {
        if (!input) return;
        input.addEventListener('input', () => {
            clearFieldError(input);
            if (msgArea.textContent.includes('Please correct')) {
                msgArea.textContent = '';
            }
        });
    });

    // Email regex validation (RFC 5322 compatible pattern)
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // 1. Perform explicit validation
        let hasError = false;
        let firstInvalidField = null;

        const nameVal = (nameInput?.value || '').trim();
        const emailVal = (emailInput?.value || '').trim();
        const msgVal = (messageInput?.value || '').trim();

        // Name validation
        if (!nameVal) {
            setFieldError(nameInput, 'Name is required.');
            hasError = true;
            if (!firstInvalidField) firstInvalidField = nameInput;
        } else if (nameVal.length < 2) {
            setFieldError(nameInput, 'Name must be at least 2 characters.');
            hasError = true;
            if (!firstInvalidField) firstInvalidField = nameInput;
        } else {
            clearFieldError(nameInput);
        }

        // Email validation
        if (!emailVal) {
            setFieldError(emailInput, 'Email address is required.');
            hasError = true;
            if (!firstInvalidField) firstInvalidField = emailInput;
        } else if (!emailRegex.test(emailVal)) {
            setFieldError(emailInput, 'Please enter a valid email address (e.g. name@domain.com).');
            hasError = true;
            if (!firstInvalidField) firstInvalidField = emailInput;
        } else {
            clearFieldError(emailInput);
        }

        // Message validation
        if (!msgVal) {
            setFieldError(messageInput, 'Message is required.');
            hasError = true;
            if (!firstInvalidField) firstInvalidField = messageInput;
        } else if (msgVal.length < 10) {
            setFieldError(messageInput, 'Message must be at least 10 characters.');
            hasError = true;
            if (!firstInvalidField) firstInvalidField = messageInput;
        } else {
            clearFieldError(messageInput);
        }

        if (hasError) {
            msgArea.textContent = 'Please correct the highlighted fields before sending.';
            msgArea.style.color = '#ef4444';
            if (firstInvalidField) {
                firstInvalidField.focus();
            }
            return;
        }

        // 2. Prevent duplicate submission
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = 'Sending...';
        submitBtn.disabled = true;
        msgArea.textContent = 'Processing transmission...';
        msgArea.style.color = 'var(--accent-primary)';

        // 3. Handle endpoint submission or honest fallback
        if (CONTACT_ENDPOINT && CONTACT_ENDPOINT.trim() !== '') {
            try {
                const formData = new FormData(form);
                const response = await fetch(CONTACT_ENDPOINT, {
                    method: 'POST',
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });

                if (response.ok) {
                    submitBtn.innerHTML = 'Message Sent';
                    submitBtn.classList.remove('btn-primary');
                    submitBtn.classList.add('btn-secondary');
                    msgArea.textContent = 'Message transmitted successfully. Thank you!';
                    msgArea.style.color = 'var(--status-hands-on)';
                    form.reset();
                } else {
                    throw new Error('Server returned an error');
                }
            } catch (error) {
                submitBtn.innerHTML = 'Error Sending';
                msgArea.textContent = 'Unable to send message at this time. Please connect directly via GitHub.';
                msgArea.style.color = '#ef4444';
            } finally {
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    submitBtn.classList.add('btn-primary');
                    submitBtn.classList.remove('btn-secondary');
                    msgArea.textContent = '';
                }, 5000);
            }
        } else {
            // Honest notification when endpoint is not configured
            submitBtn.innerHTML = 'Endpoint Not Configured';
            submitBtn.classList.remove('btn-primary');
            submitBtn.classList.add('btn-secondary');
            
            msgArea.textContent = '';
            const textPrefix = document.createTextNode('Contact form delivery is currently not configured. Please connect directly via ');
            msgArea.appendChild(textPrefix);

            const safeGithubUrl = getSafeUrl(siteConfig.github);
            if (safeGithubUrl) {
                const link = document.createElement('a');
                link.href = safeGithubUrl;
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                link.className = 'inline-link';
                link.textContent = 'GitHub Profile';
                msgArea.appendChild(link);
            } else {
                const span = document.createElement('span');
                span.className = 'mono';
                span.textContent = 'GitHub Profile';
                msgArea.appendChild(span);
            }

            const textSuffix = document.createTextNode('.');
            msgArea.appendChild(textSuffix);
            msgArea.style.color = 'var(--accent-primary)';

            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.classList.add('btn-primary');
                submitBtn.classList.remove('btn-secondary');
            }, 6000);
        }
    });
}
