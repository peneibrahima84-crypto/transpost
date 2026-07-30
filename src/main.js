document.addEventListener('DOMContentLoaded', () => {
    // Initialize Language Toggle
    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const lang = e.target.getAttribute('data-lang');
            window.Transpost.setLanguage(lang);
        });
    });

    // Initialize Language
    window.Transpost.setLanguage('fr');

    // Initialize Tabs System
    window.Transpost.initTabs();
});
