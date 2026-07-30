window.Transpost = window.Transpost || {};
window.Transpost.modules = window.Transpost.modules || {};

window.Transpost.modules.taxi = {
    render: function() {
        const t = window.Transpost.t;
        return `
            <form class="search-form" id="taxi-form">
                <div class="form-group">
                    <label>${t('form.departure')}</label>
                    <div class="input-with-icon">
                        <i class="ph ph-map-pin"></i>
                        <input type="text" placeholder="Ex: Garage Baux Maraîchers" required>
                    </div>
                </div>
                <div class="form-group">
                    <label>${t('form.arrival')}</label>
                    <div class="input-with-icon">
                        <i class="ph-fill ph-map-pin"></i>
                        <input type="text" placeholder="Ex: Mbour" required>
                    </div>
                </div>
                <div class="form-group">
                    <label>${t('form.date')}</label>
                    <div class="input-with-icon">
                        <i class="ph ph-clock"></i>
                        <input type="datetime-local" required>
                    </div>
                </div>
                <div class="form-group">
                    <label>${t('form.passengers')}</label>
                    <div class="input-with-icon">
                        <i class="ph ph-users"></i>
                        <select required>
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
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
            <div id="taxi-results" class="results-list" style="display: none;"></div>
        `;
    },
    attachEvents: function(container) {
        const form = container.querySelector('#taxi-form');
        const resultsContainer = container.querySelector('#taxi-results');

        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const isFr = window.Transpost.getCurrentLang() === 'fr';
            
            resultsContainer.innerHTML = `
                <div class="result-card">
                    <div class="result-info">
                        <div class="company-logo" style="background: var(--primary-light); color: var(--primary);">
                            <i class="ph-fill ph-car-profile"></i>
                        </div>
                        <div class="result-details">
                            <h4>Garage Baux Maraîchers → Mbour</h4>
                            <p>${isFr ? 'Départ estimé :' : 'Waktu buy dem (est.) :'} ~09:30 (4/7 places)</p>
                            <span class="verified-badge" style="background: var(--gray-200); color: var(--gray-800);">
                                <i class="ph-fill ph-info"></i>
                                ${isFr ? "Frais de réservation : 500 FCFA" : "Frais de réservation : 500 FCFA"}
                            </span>
                        </div>
                    </div>
                    <div class="result-price">
                        <div class="price">2 500 FCFA</div>
                        <div style="font-size: 0.75rem; color: var(--gray-600); margin-bottom: 8px; text-align: right;">
                            ${isFr ? "Prix indicatif" : "Njëg li (indicatif)"}
                        </div>
                        <button class="btn-outline" style="padding: 6px 12px; font-size: 0.875rem;" onclick="alert('${isFr ? 'Réservation...' : 'Réservation...'}')">
                            ${isFr ? "Réserver ma place" : "Tann sama palaas"}
                        </button>
                    </div>
                </div>
            `;
            resultsContainer.style.display = 'flex';
        });
    }
};
