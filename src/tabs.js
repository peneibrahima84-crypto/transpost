window.Transpost = window.Transpost || {};

window.Transpost.initTabs = function() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const moduleContainer = document.getElementById('module-container');

    // Default to 'bus' tab
    loadModule('bus', moduleContainer);

    tabBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            tabBtns.forEach(b => b.classList.remove('active'));
            const clickedBtn = e.target.closest('.tab-btn');
            clickedBtn.classList.add('active');

            const tabName = clickedBtn.getAttribute('data-tab');
            
            moduleContainer.innerHTML = '<div class="loading">Chargement...</div>';
            
            // Artificial slight delay to simulate loading for UX
            setTimeout(() => {
                loadModule(tabName, moduleContainer);
            }, 100);
        });
    });

    document.addEventListener('languageChanged', () => {
        const activeTab = document.querySelector('.tab-btn.active').getAttribute('data-tab');
        loadModule(activeTab, moduleContainer);
    });
};

function loadModule(name, container) {
    try {
        const module = window.Transpost.modules[name];
        
        if (module) {
            container.innerHTML = module.render();
            if (module.attachEvents) {
                module.attachEvents(container);
            }
        } else {
            container.innerHTML = `<div style="color: red; padding: 20px;">Erreur : Module ${name} introuvable.</div>`;
        }
    } catch (error) {
        console.error(`Error loading module ${name}:`, error);
        container.innerHTML = `<div style="color: red; padding: 20px;">Erreur lors du chargement du module.</div>`;
    }
}
