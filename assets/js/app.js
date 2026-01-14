// ============================================
// FONCTIONS UTILITAIRES SUPPLÉMENTAIRES
// ============================================

// Valider un formulaire
function validerFormulaire(formElement) {
    const inputs = formElement.querySelectorAll('[required]');
    let valide = true;
    
    inputs.forEach(input => {
        if (!input.value) {
            input.style.borderColor = '#dc2626';
            valide = false;
        } else {
            input.style.borderColor = '#d1d5db';
        }
    });
    
    return valide;
}

// Confirmer une action
function confirmerAction(message, callback) {
    if (confirm(message)) {
        callback();
    }
}

// Exporter en CSV (pour rapports futurs)
function exporterCSV(data, filename) {
    const csv = convertirEnCSV(data);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
}

function convertirEnCSV(data) {
    if (!data || data.length === 0) return '';
    
    const headers = Object.keys(data[0]);
    const rows = data.map(row => 
        headers.map(header => JSON.stringify(row[header] || '')).join(',')
    );
    
    return [headers.join(','), ...rows].join('\n');
}

// Rechercher dans les dossiers
function rechercherDossiers(terme) {
    terme = terme.toLowerCase();
    return demoData.dossiers.filter(d => 
        d.numero_dossier?.toLowerCase().includes(terme) ||
        d.nom_homme.toLowerCase().includes(terme) ||
        d.prenom_homme.toLowerCase().includes(terme) ||
        d.nom_femme.toLowerCase().includes(terme) ||
        d.prenom_femme.toLowerCase().includes(terme) ||
        d.telephone?.includes(terme)
    );
}

// Statistiques avancées
function calculerStatistiques() {
    const stats = {
        total: demoData.dossiers.length,
        par_statut: {},
        duree_moyenne: 0,
        taux_reussite: 0
    };
    
    // Compter par statut
    demoData.dossiers.forEach(d => {
        stats.par_statut[d.statut] = (stats.par_statut[d.statut] || 0) + 1;
    });
    
    // Calculer durée moyenne (création -> terminé)
    const termines = demoData.dossiers.filter(d => d.statut === 'termine');
    if (termines.length > 0) {
        const durees = termines.map(d => {
            const debut = new Date(d.date_creation);
            const fin = new Date(d.date_signature || d.date_creation);
            return Math.floor((fin - debut) / (1000 * 60 * 60 * 24)); // jours
        });
        stats.duree_moyenne = Math.round(durees.reduce((a, b) => a + b, 0) / durees.length);
    }
    
    // Taux de réussite
    const total_traites = demoData.dossiers.filter(d => 
        ['termine', 'bloque'].includes(d.statut)
    ).length;
    
    if (total_traites > 0) {
        stats.taux_reussite = Math.round((termines.length / total_traites) * 100);
    }
    
    return stats;
}

// Générer un rapport PDF (simulation)
function genererRapportPDF(type, periode) {
    console.log(`Génération rapport ${type} pour ${periode}...`);
    afficherNotification(
        `📄 Rapport ${type} généré avec succès ! (Simulation)`,
        'success'
    );
}

// Envoyer notification (simulation email/SMS)
function envoyerNotification(destinataire, message) {
    console.log(`Notification envoyée à ${destinataire}: ${message}`);
    afficherNotification(
        `📧 Notification envoyée à ${destinataire}`,
        'success'
    );
}

// Logger les actions (audit trail)
function loggerAction(utilisateur, action, details) {
    const log = {
        timestamp: new Date().toISOString(),
        utilisateur: utilisateur,
        action: action,
        details: details
    };
    
    console.log('Action loggée:', log);
    
    // Dans le système réel, ceci serait sauvegardé en BD
    const logs = JSON.parse(localStorage.getItem('ibesr_audit_logs') || '[]');
    logs.push(log);
    localStorage.setItem('ibesr_audit_logs', JSON.stringify(logs));
}

// Réinitialiser les données de démo
function reinitialiserDemo() {
    if (confirm('⚠️ ATTENTION: Réinitialiser toutes les données de démonstration ?')) {
        localStorage.removeItem('ibesr_demo_data');
        localStorage.removeItem('ibesr_audit_logs');
        afficherNotification('Données réinitialisées. Rechargement...', 'info');
        setTimeout(() => location.reload(), 2000);
    }
}

// Vérifier la validité d'un numéro de téléphone haïtien
function validerTelephoneHaitien(numero) {
    // Format: +509 XXXX-XXXX ou 509XXXXXXXX ou XXXX-XXXX
    const patterns = [
        /^\+?509\s?\d{4}-?\d{4}$/,
        /^\d{4}-?\d{4}$/
    ];
    
    return patterns.some(pattern => pattern.test(numero));
}

// Formater un numéro de téléphone
function formaterTelephone(numero) {
    // Enlever tous les caractères non-numériques sauf le +
    let cleaned = numero.replace(/[^\d+]/g, '');
    
    // Ajouter +509 si absent
    if (!cleaned.startsWith('+509') && !cleaned.startsWith('509')) {
        cleaned = '+509' + cleaned;
    } else if (cleaned.startsWith('509')) {
        cleaned = '+' + cleaned;
    }
    
    // Format: +509 XXXX-XXXX
    const match = cleaned.match(/^\+?509(\d{4})(\d{4})$/);
    if (match) {
        return `+509 ${match[1]}-${match[2]}`;
    }
    
    return numero; // Retourner original si format invalide
}

// Calculer l'âge à une date donnée
function calculerAgeADate(dateNaissance, dateReference = new Date()) {
    const naissance = new Date(dateNaissance);
    let age = dateReference.getFullYear() - naissance.getFullYear();
    const mois = dateReference.getMonth() - naissance.getMonth();
    
    if (mois < 0 || (mois === 0 && dateReference.getDate() < naissance.getDate())) {
        age--;
    }
    
    return age;
}

// Vérifier si le couple est majeur (18 ans minimum)
function verifierAgeLegal(dossier) {
    const ageHomme = calculerAge(dossier.date_naissance_homme);
    const ageFemme = calculerAge(dossier.date_naissance_femme);
    
    return {
        homme_majeur: ageHomme >= 18,
        femme_majeure: ageFemme >= 18,
        tous_majeurs: ageHomme >= 18 && ageFemme >= 18,
        age_homme: ageHomme,
        age_femme: ageFemme
    };
}

// Détecter le navigateur
function detecterNavigateur() {
    const ua = navigator.userAgent;
    let browser = 'Unknown';
    
    if (ua.includes('Firefox')) browser = 'Firefox';
    else if (ua.includes('Chrome')) browser = 'Chrome';
    else if (ua.includes('Safari')) browser = 'Safari';
    else if (ua.includes('Edge')) browser = 'Edge';
    
    return browser;
}

// Vérifier la compatibilité du navigateur
function verifierCompatibilite() {
    const features = {
        localStorage: typeof(Storage) !== 'undefined',
        fetch: typeof(fetch) !== 'undefined',
        flexbox: CSS.supports('display', 'flex'),
        grid: CSS.supports('display', 'grid')
    };
    
    const incompatible = Object.entries(features)
        .filter(([key, supported]) => !supported)
        .map(([key]) => key);
    
    if (incompatible.length > 0) {
        console.warn('Fonctionnalités non supportées:', incompatible);
        alert(`⚠️ Votre navigateur ne supporte pas certaines fonctionnalités: ${incompatible.join(', ')}\n\nVeuillez utiliser un navigateur moderne (Chrome, Firefox, Edge).`);
    }
    
    return incompatible.length === 0;
}

// Initialisation globale
document.addEventListener('DOMContentLoaded', function() {
    // Vérifier compatibilité
    verifierCompatibilite();
    
    // Logger l'accès
    const page = window.location.pathname.split('/').pop() || 'index.html';
    loggerAction('Système', 'Page visitée', page);
    
    console.log('🚀 Maquette IBESR chargée avec succès');
    console.log('📊 Navigateur:', detecterNavigateur());
    console.log('💾 Données:', demoData.dossiers.length, 'dossiers');
});

// Exporter pour utilisation globale
window.validerFormulaire = validerFormulaire;
window.confirmerAction = confirmerAction;
window.exporterCSV = exporterCSV;
window.rechercherDossiers = rechercherDossiers;
window.calculerStatistiques = calculerStatistiques;
window.genererRapportPDF = genererRapportPDF;
window.envoyerNotification = envoyerNotification;
window.loggerAction = loggerAction;
window.reinitialiserDemo = reinitialiserDemo;
window.validerTelephoneHaitien = validerTelephoneHaitien;
window.formaterTelephone = formaterTelephone;
window.verifierAgeLegal = verifierAgeLegal;
