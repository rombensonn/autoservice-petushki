const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
        const targetId = link.getAttribute('href');

        if (!targetId || targetId === '#') {
            return;
        }

        const target = document.querySelector(targetId);

        if (!target) {
            return;
        }

        event.preventDefault();
        target.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
            block: 'start',
        });
    });
});

document.querySelectorAll('.faq-item__button').forEach((button) => {
    button.addEventListener('click', () => {
        const contentId = button.getAttribute('aria-controls');
        const content = contentId ? document.getElementById(contentId) : null;
        const isExpanded = button.getAttribute('aria-expanded') === 'true';

        if (!content) {
            return;
        }

        button.setAttribute('aria-expanded', String(!isExpanded));
        content.hidden = isExpanded;
    });
});
