window.Transpost = window.Transpost || {};
window.Transpost.modules = window.Transpost.modules || {};

window.Transpost.modules.bus = {
    render: function() {
        const t = window.Transpost.t;
        return `
            <form class="search-form" id="bus-form">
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
                        <input type="text" placeholder="Ex: Saint-Louis" required>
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
                            <option value="3">3</option>
                            <option value="4">4+</option>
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
            <div id="bus-results" class="results-list" style="display: none;"></div>
        `;
    },
    attachEvents: function(container) {
        const form = container.querySelector('#bus-form');
        const resultsContainer = container.querySelector('#bus-results');

        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const isFr = window.Transpost.getCurrentLang() === 'fr';
            
            resultsContainer.innerHTML = `
                <div class="result-card">
                    <div class="result-info">
                        <div class="company-logo">ST</div>
                        <div class="result-details">
                            <h4>Salam Transport</h4>
                            <p>08:00 - 12:30 (4h 30m)</p>
                            <span class="verified-badge">
                                <i class="ph-fill ph-check-circle"></i>
                                ${isFr ? "Vérifié par Transpost" : "Transpost dëggel na ko"}
                            </span>
                        </div>
                    </div>
                    <div class="result-price">
                        <div class="price">4 500 FCFA</div>
                        <button class="btn-outline" style="margin-top: 8px; padding: 6px 12px; font-size: 0.875rem;" onclick="alert('${isFr ? 'Ouverture du plan de sièges...' : 'Ubbital plan palaas yi...'}')">
                            ${isFr ? "Choisir ma place" : "Tann sama palaas"}
                        </button>
                    </div>
                </div>
                
                <div class="result-card">
                    <div class="result-info">
                        <div class="company-logo">ND</div>
                        <div class="result-details">
                            <h4>Ndiaye Transport (Minibus)</h4>
                            <p>10:00 - 14:45 (4h 45m)</p>
                            <span class="verified-badge">
                                <i class="ph-fill ph-check-circle"></i>
                                ${isFr ? "Vérifié par Transpost" : "Transpost dëggel na ko"}
                            </span>
                        </div>
                    </div>
                    <div class="result-price">
                        <div class="price">4 000 FCFA</div>
                        <button class="btn-outline" style="margin-top: 8px; padding: 6px 12px; font-size: 0.875rem;" onclick="alert('${isFr ? 'Ouverture du plan de sièges...' : 'Ubbital plan palaas yi...'}')">
                            ${isFr ? "Choisir ma place" : "Tann sama palaas"}
                        </button>
                    </div>
                </div>
            `;
            resultsContainer.style.display = 'flex';
        });
    }
};
