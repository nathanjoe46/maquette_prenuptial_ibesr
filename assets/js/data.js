// ============================================
// DONNÉES DE DÉMONSTRATION
// ============================================

const demoData = {
    // Dossiers existants
    dossiers: [
        {
            id: 1,
            numero_dossier: "PREN-2026-0001",
            nom_homme: "JEAN",
            prenom_homme: "Pierre",
            date_naissance_homme: "1995-03-15",
            nom_femme: "LOUIS",
            prenom_femme: "Marie",
            date_naissance_femme: "1997-06-22",
            telephone: "+509 3812-3456",
            statut: "termine",
            date_creation: "2026-01-05",
            date_paiement: "2026-01-05",
            montant_paye: 2500,
            agent_responsable: "Marie JOSEPH"
        },
        {
            id: 2,
            numero_dossier: "PREN-2026-0002",
            nom_homme: "CHARLES",
            prenom_homme: "Jacques",
            date_naissance_homme: "1992-08-10",
            nom_femme: "BAPTISTE",
            prenom_femme: "Anne",
            date_naissance_femme: "1994-11-05",
            telephone: "+509 4567-8901",
            statut: "en_attente_signature",
            date_creation: "2026-01-08",
            date_paiement: "2026-01-08",
            montant_paye: 2500,
            agent_responsable: "Marie JOSEPH"
        },
        {
            id: 3,
            numero_dossier: "PREN-2026-0003",
            nom_homme: "PIERRE",
            prenom_homme: "Jean-Claude",
            date_naissance_homme: "1990-05-20",
            nom_femme: "MICHEL",
            prenom_femme: "Claudette",
            date_naissance_femme: "1993-09-12",
            telephone: "+509 3298-7654",
            statut: "resultats_disponibles",
            date_creation: "2026-01-10",
            date_paiement: "2026-01-10",
            montant_paye: 2500,
            agent_responsable: "Marie JOSEPH"
        },
        {
            id: 4,
            numero_dossier: "PREN-2026-0004",
            nom_homme: "JOSEPH",
            prenom_homme: "Paul",
            date_naissance_homme: "1988-12-03",
            nom_femme: "SIMON",
            prenom_femme: "Rachel",
            date_naissance_femme: "1991-07-18",
            telephone: "+509 4712-3456",
            statut: "en_attente_labo",
            date_creation: "2026-01-11",
            date_paiement: "2026-01-11",
            montant_paye: 2500,
            agent_responsable: "Marie JOSEPH"
        },
        {
            id: 5,
            numero_dossier: "PREN-2026-0005",
            nom_homme: "ANTOINE",
            prenom_homme: "Marc",
            date_naissance_homme: "1996-02-28",
            nom_femme: "FRANCOIS",
            prenom_femme: "Sophie",
            date_naissance_femme: "1998-04-15",
            telephone: "+509 3145-6789",
            statut: "paye",
            date_creation: "2026-01-12",
            date_paiement: "2026-01-12",
            montant_paye: 2500,
            agent_responsable: "Marie JOSEPH"
        },
        {
            id: 6,
            numero_dossier: null,
            nom_homme: "LAURENT",
            prenom_homme: "Daniel",
            date_naissance_homme: "1994-10-07",
            nom_femme: "MARTIN",
            prenom_femme: "Isabelle",
            date_naissance_femme: "1996-01-25",
            telephone: "+509 4823-9012",
            statut: "en_attente_paiement",
            date_creation: "2026-01-13",
            date_paiement: null,
            montant_paye: 0,
            agent_responsable: "Marie JOSEPH"
        }
    ],
    
    // Résultats laboratoire
    resultatsLabo: {
        3: { // Dossier ID 3
            homme: {
                vdrl: "negatif",
                groupe_sanguin: "O+",
                glycemie: "95",
                sickling: "negatif",
                elisa: "negatif",
                western_blot: "negatif",
                resultat_global: "ok"
            },
            femme: {
                vdrl: "negatif",
                groupe_sanguin: "A+",
                glycemie: "88",
                sickling: "negatif",
                elisa: "negatif",
                western_blot: "negatif",
                resultat_global: "ok"
            },
            date_analyse: "2026-01-12",
            technicien: "Dr. Claire LOUIS"
        }
    },
    
    // Statistiques
    stats: {
        total_dossiers: 6,
        en_attente_paiement: 1,
        en_cours: 3,
        termines: 1,
        bloques: 0,
        revenus_mois: 12500
    }
};

// ============================================
// FONCTIONS UTILITAIRES
// ============================================

// Formater la date
function formatDate(dateString) {
    if (!dateString) return '-';
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('fr-FR', options);
}

// Formater le montant
function formatMontant(montant) {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'HTG',
        minimumFractionDigits: 0
    }).format(montant);
}

// Obtenir le libellé du statut
function getStatutLabel(statut) {
    const labels = {
        'en_attente_paiement': 'En attente paiement',
        'paye': 'Payé',
        'en_attente_labo': 'En attente laboratoire',
        'resultats_disponibles': 'Résultats disponibles',
        'en_attente_signature': 'En attente signature',
        'termine': 'Terminé',
        'bloque': 'Bloqué',
        'archive': 'Archivé'
    };
    return labels[statut] || statut;
}

// Obtenir la classe CSS du statut
function getStatutClass(statut) {
    const classes = {
        'en_attente_paiement': 'attente',
        'paye': 'paye',
        'en_attente_labo': 'labo',
        'resultats_disponibles': 'labo',
        'en_attente_signature': 'paye',
        'termine': 'termine',
        'bloque': 'bloque',
        'archive': 'termine'
    };
    return classes[statut] || 'attente';
}

// Calculer l'âge
function calculerAge(dateNaissance) {
    const aujourd_hui = new Date();
    const naissance = new Date(dateNaissance);
    let age = aujourd_hui.getFullYear() - naissance.getFullYear();
    const mois = aujourd_hui.getMonth() - naissance.getMonth();
    if (mois < 0 || (mois === 0 && aujourd_hui.getDate() < naissance.getDate())) {
        age--;
    }
    return age;
}

// Obtenir le dossier par ID
function getDossierById(id) {
    return demoData.dossiers.find(d => d.id === parseInt(id));
}

// Générer un nouveau numéro de dossier
function genererNumeroDossier() {
    const annee = new Date().getFullYear();
    const dernierNumero = demoData.dossiers
        .filter(d => d.numero_dossier)
        .map(d => parseInt(d.numero_dossier.split('-')[2]))
        .reduce((max, num) => Math.max(max, num), 0);
    const nouveauNumero = (dernierNumero + 1).toString().padStart(4, '0');
    return `PREN-${annee}-${nouveauNumero}`;
}

// Sauvegarder dans localStorage (pour la démo)
function sauvegarderDonnees() {
    localStorage.setItem('ibesr_demo_data', JSON.stringify(demoData));
}

// Charger depuis localStorage
function chargerDonnees() {
    const data = localStorage.getItem('ibesr_demo_data');
    if (data) {
        const parsed = JSON.parse(data);
        demoData.dossiers = parsed.dossiers;
        demoData.resultatsLabo = parsed.resultatsLabo;
        demoData.stats = parsed.stats;
    }
}

// Mettre à jour les statistiques
function mettreAJourStats() {
    demoData.stats.total_dossiers = demoData.dossiers.length;
    demoData.stats.en_attente_paiement = demoData.dossiers.filter(d => d.statut === 'en_attente_paiement').length;
    demoData.stats.en_cours = demoData.dossiers.filter(d => 
        ['paye', 'en_attente_labo', 'resultats_disponibles', 'en_attente_signature'].includes(d.statut)
    ).length;
    demoData.stats.termines = demoData.dossiers.filter(d => d.statut === 'termine').length;
    demoData.stats.bloques = demoData.dossiers.filter(d => d.statut === 'bloque').length;
    demoData.stats.revenus_mois = demoData.dossiers
        .filter(d => d.montant_paye > 0)
        .reduce((sum, d) => sum + d.montant_paye, 0);
}

// Afficher une notification
function afficherNotification(message, type = 'success') {
    // Créer l'élément notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#059669' : type === 'error' ? '#dc2626' : '#3b82f6'};
        color: white;
        border-radius: 0.5rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Supprimer après 3 secondes
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Ajouter les animations CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// INITIALISATION
// ============================================

// Charger les données au démarrage
document.addEventListener('DOMContentLoaded', function() {
    chargerDonnees();
    mettreAJourStats();
});

// Exporter pour utilisation globale
window.demoData = demoData;
window.formatDate = formatDate;
window.formatMontant = formatMontant;
window.getStatutLabel = getStatutLabel;
window.getStatutClass = getStatutClass;
window.calculerAge = calculerAge;
window.getDossierById = getDossierById;
window.genererNumeroDossier = genererNumeroDossier;
window.sauvegarderDonnees = sauvegarderDonnees;
window.mettreAJourStats = mettreAJourStats;
window.afficherNotification = afficherNotification;
