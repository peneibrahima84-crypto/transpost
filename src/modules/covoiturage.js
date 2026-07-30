window.Transpost = window.Transpost || {};
window.Transpost.modules = window.Transpost.modules || {};

window.Transpost.modules.covoiturage = {
    render: function() {
        const t = window.Transpost.t;
        return `
            <div class="covoit-tabs" style="display: flex; gap: 16px; margin-bottom: 24px; border-bottom: 1px solid var(--gray-200); padding-bottom: 8px;">
                <button class="covoit-tab active" data-action="find" style="font-weight: 600; padding: 8px 0; border-bottom: 2px solid var(--primary); color: var(--primary);">
                    ${t('covoit.find')}
                </button>
                <button class="covoit-tab" data-action="offer" style="font-weight: 600; padding: 8px 0; color: var(--gray-600);">
                    ${t('covoit.offer')}
                </button>
            </div>

            <form class="search-form" id="covoit-find-form">
                <div class="form-group">
                    <label>${t('form.departure')}</label>
                    <div class="input-with-icon">
                        <i class="ph ph-map-pin"></i>
                        <input type="text" placeholder="Ex: Thiès" required>
                    </div>
                </div>
                <div class="form-group">
                    <label>${t('form.arrival')}</label>
                    <div class="input-with-icon">
                        <i class="ph-fill ph-map-pin"></i>
                        <input type="text" placeholder="Ex: Dakar" required>
                    </div>
                </div>
                <div class="form-group">
                    <label>${t('form.date')}</label>
                    <div class="input-with-icon">
                        <i class="ph ph-calendar-blank"></i>
                        <input type="date" required>
                    </div>
                </div>
                <div class="form-group">
                    <label>${t('form.passengers')}</label>
                    <div class="input-with-icon">
                        <i class="ph ph-users"></i>
                        <select required>
                            <option value="1">1</option>
                            <option value="2">2</option>
                        </select>
                    </div>
                </div>
                <div class="form-group" style="justify-content: flex-end;">
                    <button type="submit" class="btn-primary">
                        <i class="ph ph-magnifying-glass"></i>
                        ${t('form.search')}
                    </button>
                </div>
            </form>

            <form class="search-form covoit-form" id="covoit-offer-form" style="display: none;">
                <div class="form-group">
                    <label>${t('form.departure')}</label>
                    <div class="input-with-icon">
                        <i class="ph ph-map-pin"></i>
                        <input type="text" placeholder="Ex: Dakar" required>
                    </div>
                </div>
                <div class="form-group">
                    <label>${t('form.arrival')}</label>
                    <div class="input-with-icon">
                        <i class="ph-fill ph-map-pin"></i>
                        <input type="text" placeholder="Ex: Touba" required>
                    </div>
                </div>
                <div class="form-group">
                    <label>Date et Heure</label>
                    <div class="input-with-icon">
                        <i class="ph ph-clock"></i>
                        <input type="datetime-local" required>
                    </div>
                </div>
                <div class="form-group">
                    <label>Places disponibles</label>
                    <div class="input-with-icon">
                        <i class="ph ph-users"></i>
                        <select required>
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>
                        </select>
                    </div>
                </div>
                <div class="form-group" style="grid-column: 1 / -1; display: flex; flex-direction: row; align-items: center; gap: 8px;">
                    <input type="checkbox" id="accept-colis" style="width: auto;">
                    <label for="accept-colis" style="font-weight: 500; cursor: pointer;">
                        J'accepte de transporter un colis sur ce trajet (Optionnel)
                    </label>
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <button type="submit" class="btn-primary" style="width: 100%;">
                        <i class="ph ph-plus-circle"></i>
                        Publier mon trajet
                    </button>
                </div>
            </form>
            
            <div id="covoit-results" class="results-list" style="display: none;"></div>
        `;
    },
    attachEvents: function(container) {
        const tabs = container.querySelectorAll('.covoit-tab');
        const findForm = container.querySelector('#covoit-find-form');
        const offerForm = container.querySelector('#covoit-offer-form');
        const resultsContainer = container.querySelector('#covoit-results');

        if (!findForm || !offerForm) return;

        tabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                tabs.forEach(t => {
                    t.classList.remove('active');
                    t.style.borderBottom = 'none';
                    t.style.color = 'var(--gray-600)';
                });
                
                const target = e.target;
                target.classList.add('active');
                target.style.borderBottom = '2px solid var(--primary)';
                target.style.color = 'var(--primary)';

                const action = target.getAttribute('data-action');
                if (action === 'find') {
                    findForm.style.display = 'grid';
                    offerForm.style.display = 'none';
                    resultsContainer.style.display = 'none';
                } else {
                    findForm.style.display = 'none';
                    offerForm.style.display = 'grid';
                    resultsContainer.style.display = 'none';
                }
            });
        });

        findForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const isFr = window.Transpost.getCurrentLang() === 'fr';
            
            resultsContainer.innerHTML = `
                <div class="result-card">
                    <div class="result-info">
                        <div class="company-logo" style="background: var(--gray-200);">
                            <i class="ph-fill ph-user"></i>
                        </div>
                        <div class="result-details">
                            <h4>Amadou D. (Dacia Duster)</h4>
                            <p>Départ : 14:00 (Reste 2 places)</p>
                            <span class="verified-badge">
                                <i class="ph-fill ph-check-circle"></i>
                                ${isFr ? "Conducteur vérifié" : "Conducteur vérifié"}
                            </span>
                        </div>
                    </div>
                    <div class="result-price">
                        <div class="price">3 000 FCFA</div>
                        <button class="btn-outline" style="margin-top: 8px; padding: 6px 12px; font-size: 0.875rem;" onclick="alert('${isFr ? 'Réservation...' : 'Réservation...'}')">
                            ${isFr ? "Réserver ma place" : "Tann sama palaas"}
                        </button>
                    </div>
                </div>
            `;
            resultsContainer.style.display = 'flex';
        });

        offerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const isFr = window.Transpost.getCurrentLang() === 'fr';
            alert(isFr ? "Redirection vers la création de compte / connexion..." : "Redirection vers la création de compte / connexion...");
        });
    }
};
