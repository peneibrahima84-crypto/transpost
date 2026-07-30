window.Transpost = window.Transpost || {};

window.Transpost.dictionary = {
    fr: {
        "hero.title": "Réservez votre place. Même à l'avant. Enfin.",
        "hero.subtitle": "Bus, taxis, covoiturage et colis — un seul endroit pour voyager et envoyer partout au Sénégal.",
        "hero.price_badge": "Dakar → Saint-Louis dès 4 000 FCFA · Paiement Wave, Orange Money ou carte",
        
        "tabs.bus": "Choisir mon siège",
        "tabs.taxi": "Trouver un départ",
        "tabs.covoiturage": "Trouver un trajet",
        "tabs.colis": "Envoyer un colis",

        "reassurance.drivers": "Chauffeurs vérifiés",
        "reassurance.partners": "Partenaires officiels",
        "reassurance.reviews": "Avis clients réels",
        "reassurance.support": "Support WhatsApp 7j/7",

        "form.departure": "Ville de départ",
        "form.arrival": "Ville d'arrivée",
        "form.date": "Date de départ",
        "form.passengers": "Passagers",
        "form.search": "Rechercher",
        
        "covoit.find": "Trouver un trajet",
        "covoit.offer": "Proposer un trajet",
        
        "colis.promo_title": "1er colis de moins de 500g offert 🎁",
        "colis.promo_text": "Testez notre service colis : votre premier envoi de moins de 500g est gratuit, sans commission.",
        "colis.size": "Taille/Poids",
        "colis.send": "Voir les offres"
    },
    wo: {
        "hero.title": "Jàppal sa palaas lu jiitu ngay dem garage, léegi meun a nek.",
        "hero.subtitle": "Bus, 7 palaas, partikilié ak yobanté— benn app rekk pour dem ak yónnee fepp ci Senegaal.",
        "hero.price_badge": "Dakar → Ndar doré ci 4 000 FCFA · Fey ak Wave, Orange Money walla kart bankèèr",
        
        "tabs.bus": "Tann sama palaas",
        "tabs.taxi": "Wut 7 palaas buy dem",
        "tabs.covoiturage": "Wut partikilié buy dem",
        "tabs.colis": "Yónnee yobanté",

        "reassurance.drivers": "Chauffeur yu wóor",
        "reassurance.partners": "Keru transporteur yu wóor",
        "reassurance.reviews": "Xalaat client yi",
        "reassurance.support": "Taxawu la ci WhatsApp bés bu nekk",

        "form.departure": "Fingay bayyiko",
        "form.arrival": "Fingay jëm",
        "form.date": "Bis bi",
        "form.passengers": "Nit ñi",
        "form.search": "Seet",

        "covoit.find": "Wut partikilié buy dem",
        "covoit.offer": "Yooru",

        "colis.promo_title": "Sa yobbanté bu jëkk (lu yëës 500g) do fay dara 🎁",
        "colis.promo_text": "Testez notre service colis : votre premier envoi de moins de 500g est gratuit, sans commission.", 
        "colis.size": "Taille/Poids", 
        "colis.send": "Xool offres yi"
    }
};

window.Transpost.currentLang = 'fr';

window.Transpost.setLanguage = function(lang) {
    if (!window.Transpost.dictionary[lang]) return;
    window.Transpost.currentLang = lang;
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (window.Transpost.dictionary[lang][key]) {
            if (el.children.length === 0) {
                el.textContent = window.Transpost.dictionary[lang][key];
            } else {
                Array.from(el.childNodes).forEach(node => {
                    if (node.nodeType === Node.TEXT_NODE && node.textContent.trim().length > 0) {
                        node.textContent = window.Transpost.dictionary[lang][key];
                    }
                });
            }
        }
    });

    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    document.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
};

window.Transpost.t = function(key) {
    return window.Transpost.dictionary[window.Transpost.currentLang][key] || key;
};

window.Transpost.getCurrentLang = function() {
    return window.Transpost.currentLang;
};
