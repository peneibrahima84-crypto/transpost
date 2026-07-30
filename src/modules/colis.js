window.Transpost = window.Transpost || {};
window.Transpost.modules = window.Transpost.modules || {};

window.Transpost.modules.colis = {
    render: function() {
        const t = window.Transpost.t;
        return `
            <div class="promo-badge">
                <i class="ph-fill ph-gift"></i>
                <div class="promo-badge-text">
                    <h4>${t('colis.promo_title')}</h4>
                    <p>${t('colis.promo_text')}</p>
                </div>
            </div>

            <form class="search-form" id="colis-form">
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
                        <input type="text" placeholder="Ex: Ziguinchor" required>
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
                    <label>${t('colis.size')}</label>
                    <div class="input-with-icon">
                        <i class="ph ph-package"></i>
                        <select required>
                            <option value="small">Petit (< 500g) - Gratuit !</option>
                            <option value="medium">Moyen (0.5kg - 5kg)</option>
                            <option value="large">Grand (> 5kg)</option>
                        </select>
                    </div>
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label>Numéro du destinataire</label>
                    <div class="input-with-icon">
                        <i class="ph ph-phone"></i>
                        <input type="tel" placeholder="Ex: 77 123 45 67" required>
                    </div>
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <button type="submit" class="btn-primary" style="width: 100%;">
                        <i class="ph ph-paper-plane-right"></i>
                        ${t('colis.send')}
                    </button>
                </div>
            </form>
            
            <div id="colis-results" class="results-list" style="display: none;"></div>
        `;
    },
    attachEvents: function(container) {
        const form = container.querySelector('#colis-form');
        const resultsContainer = container.querySelector('#colis-results');

        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const isFr = window.Transpost.getCurrentLang() === 'fr';
            
            resultsContainer.innerHTML = `
                <div class="result-card">
                    <div class="result-info">
                        <div class="company-logo" style="background: var(--success-light); color: var(--success);">
                            <i class="ph-fill ph-user"></i>
                        </div>
                        <div class="result-details">
                            <h4>Moussa (Covoiturage)</h4>
                            <p>Part aujourd'hui à 15:00</p>
                            <span class="verified-badge">
                                <i class="ph-fill ph-check-circle"></i>
                                Accepte les colis
                            </span>
                        </div>
                    </div>
                    <div class="result-price">
                        <div class="price" style="color: var(--success);">0 FCFA</div>
                        <div style="font-size: 0.75rem; color: var(--success); font-weight: 600; margin-bottom: 8px; text-align: right;">
                            Promo appliquée
                        </div>
                        <button class="btn-outline" style="padding: 6px 12px; font-size: 0.875rem;" onclick="alert('Réservation de l\\'envoi...')">
                            Envoyer avec Moussa
                        </button>
                    </div>
                </div>
            `;
            resultsContainer.style.display = 'flex';
        });
    }
};
