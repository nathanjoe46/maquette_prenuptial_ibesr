# 📋 Maquette Système Prénuptial IBESR

## 🎯 Présentation

Cette maquette interactive démontre le **workflow complet du Service Prénuptial** de l'IBESR (Institut du Bien-Être Social et de Recherches). Elle simule les interactions entre 4 acteurs clés du processus.

**Version :** 1.0 (Démonstration)  
**Date :** Janvier 2026  
**Développeur :** Jonathan Alix Pierre DORT

---

## 👥 Acteurs du Système

### 1. **Agent Prénuptial** (Marie JOSEPH)
- Création des dossiers couples
- Suivi du workflow complet
- Consultation des résultats laboratoire
- Génération des certificats

### 2. **Comptabilité** (Jean PIERRE)
- Enregistrement des paiements
- Génération des numéros de dossier (PREN-2026-XXXX)
- Vue d'ensemble financière

### 3. **Laboratoire Médical** (Dr. Claire LOUIS)
- Saisie des résultats d'analyses
- Tests médicaux (VDRL, Groupe sanguin, Glycémie, etc.)
- Validation des résultats

### 4. **Direction Générale** (Dr. Paul MICHEL)
- Signature des certificats
- Vue d'ensemble de tous les services
- Rapports globaux

---

## 🔄 Workflow Complet

```
┌─────────────────────────────────────────────────────────┐
│                WORKFLOW SERVICE PRÉNUPTIAL              │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  1. Agent crée dossier couple                           │
│     └─→ Statut: "En attente paiement"                  │
│                                                          │
│  2. Comptabilité enregistre paiement                    │
│     ├─→ Génère numéro: PREN-2026-XXXX                  │
│     └─→ Statut: "Payé"                                 │
│                                                          │
│  3. Agent envoie au laboratoire                         │
│     └─→ Statut: "En attente labo"                      │
│                                                          │
│  4. Labo saisit résultats analyses                      │
│     ├─→ Tests Homme + Femme                             │
│     └─→ Statut: "Résultats disponibles"                │
│                                                          │
│  5. Agent consulte résultats                            │
│     ├─→ Si OK: Génère certificat                       │
│     └─→ Si NON: Bloque dossier                         │
│                                                          │
│  6. Direction signe certificat                          │
│     ├─→ Signature Médecin                              │
│     ├─→ Signature Directeur                            │
│     ├─→ Signature Administratif                        │
│     └─→ Statut: "Terminé"                              │
│                                                          │
│  7. Remise certificat au couple                         │
│     └─→ Statut: "Archivé"                              │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

## 📁 Structure des Fichiers

```
maquette-prenuptial-ibesr/
│
├── index.html                          # Page connexion (sélection rôle)
│
├── assets/
│   ├── css/
│   │   └── style.css                  # Styles professionnels
│   │
│   └── js/
│       ├── data.js                    # Données démo + fonctions
│       └── app.js                     # Logique application
│
└── pages/
    ├── agent-dashboard.html            # Dashboard agent
    ├── agent-nouveau-dossier.html      # Formulaire création
    ├── agent-detail-dossier.html       # Détails dossier
    ├── comptabilite-dashboard.html     # Dashboard comptabilité
    ├── labo-dashboard.html             # Dashboard labo
    └── direction-dashboard.html        # Dashboard direction
```

---

## 🚀 Démarrage Rapide

### Option 1 : Ouvrir Directement
1. Ouvrez `index.html` dans un navigateur moderne
2. Sélectionnez un rôle pour commencer
3. Explorez le workflow

### Option 2 : Serveur Local
```bash
# Avec Python
python -m http.server 8000

# Avec PHP
php -S localhost:8000

# Ouvrez http://localhost:8000
```

---

## 📊 Données de Démonstration

La maquette inclut 6 dossiers fictifs :

1. **PREN-2026-0001** - Pierre JEAN & Marie LOUIS (Terminé)
2. **PREN-2026-0002** - Jacques CHARLES & Anne BAPTISTE (En attente signature)
3. **PREN-2026-0003** - Jean-Claude PIERRE & Claudette MICHEL (Résultats disponibles)
4. **PREN-2026-0004** - Paul JOSEPH & Rachel SIMON (Au laboratoire)
5. **PREN-2026-0005** - Marc ANTOINE & Sophie FRANCOIS (Payé)
6. **Non assigné** - Daniel LAURENT & Isabelle MARTIN (En attente paiement)

---

## 🎨 Fonctionnalités Démonstrées

### ✅ Agent Prénuptial
- [x] Création de nouveaux dossiers
- [x] Remplissage formulaire complet couple
- [x] Visualisation timeline du workflow
- [x] Envoi au laboratoire
- [x] Consultation résultats analyses
- [x] Génération certificat
- [x] Statistiques temps réel

### ✅ Comptabilité
- [x] Liste dossiers en attente paiement
- [x] Enregistrement paiements
- [x] Génération automatique numéros
- [x] Historique paiements
- [x] Statistiques financières

### ✅ Laboratoire
- [x] Liste dossiers à analyser
- [x] Saisie résultats médicaux
  - VDRL qualitatif
  - Groupe sanguin
  - Glycémie
  - Sickling Test
  - ELISA Test
  - Western Blot
- [x] Validation résultats
- [x] Historique analyses

### ✅ Direction Générale
- [x] Liste certificats à signer
- [x] Validation 3 signatures
- [x] Vue d'ensemble tous services
- [x] Rapports globaux
- [x] Statistiques institution

---

## 💾 Persistance des Données

Les données sont sauvegardées dans `localStorage` du navigateur :
- Les modifications persistent entre sessions
- Données réinitialisables (vider cache navigateur)
- Idéal pour démonstrations

---

## 🎓 Points Pédagogiques

Cette maquette démontre :

### 1. **Architecture Multi-Rôles**
- Chaque acteur a son interface dédiée
- Séparation claire des responsabilités
- Workflow collaboratif

### 2. **Gestion d'État**
- 8 statuts possibles par dossier
- Transitions contrôlées
- Historique des actions

### 3. **Validation Multi-Niveaux**
- Comptabilité valide le paiement
- Laboratoire valide les analyses
- Direction valide le certificat final

### 4. **UX Professionnelle**
- Design moderne et épuré
- Notifications temps réel
- Navigation intuitive
- Responsive (adapté mobile/tablette)

---

## 🔮 Évolutions Futures (Phase Développement)

### Phase 1 : Core Backend
- [ ] API REST PHP/Laravel
- [ ] Base de données MySQL
- [ ] Authentification sécurisée
- [ ] Gestion sessions

### Phase 2 : Fonctionnalités Avancées
- [ ] Génération PDF certificats
- [ ] Impression bons laboratoire
- [ ] Upload documents
- [ ] Recherche avancée
- [ ] Export Excel rapports

### Phase 3 : Autres Services
- [ ] Service Adoption
- [ ] Service Social
- [ ] Service Logistique
- [ ] Dashboard comptable unifié

### Phase 4 : Optimisations
- [ ] Notifications email/SMS
- [ ] Signatures électroniques
- [ ] Archivage automatique
- [ ] Sauvegarde automatique

---

## 🛠️ Technologies Utilisées

- **HTML5** - Structure
- **CSS3** - Design professionnel
- **JavaScript Vanilla** - Logique application
- **LocalStorage** - Persistance données démo

**Aucune dépendance externe** - Fonctionne offline !

---

## 📞 Contact & Support

**Développeur :** Jonathan Alix Pierre DORT  
**Institution :** IBESR (Institut du Bien-Être Social et de Recherches)  
**Email :** [votre-email]  
**GitHub :** [votre-github]

---

## 📄 License

Maquette développée exclusivement pour l'IBESR.  
Tous droits réservés © 2026

---

## 🎯 Objectif de la Présentation

Cette maquette est conçue pour :

1. ✅ **Valider le workflow** avec les responsables métier
2. ✅ **Obtenir feedback** avant développement
3. ✅ **Former les utilisateurs** au futur système
4. ✅ **Démontrer les capacités** à la direction
5. ✅ **Planifier le développement** par phases

---

## 🚨 Important

**Ceci est une MAQUETTE de démonstration.**

- Les données sont fictives
- Aucune connexion base de données réelle
- Les documents ne sont pas générés (simulations)
- À utiliser uniquement pour validation du concept

---

## 🙏 Remerciements

Merci aux équipes de l'IBESR pour leur collaboration :
- Service Prénuptial
- Service Comptabilité
- Laboratoire Médical
- Direction Générale

**Ensemble pour la digitalisation de l'IBESR ! 🇭🇹**
