# 🚀 Shonsu Dashboard

🔗 **Démo en ligne : [shonsu-dashboard.netlify.app](https://shonsu-dashboard.netlify.app)**, cliquer sur « Entrer en mode démo » (données fictives, rien n'est enregistré sur un serveur).
![Aperçu du Shonsu Dashboard](docs/apercu.png)

Tableau de bord personnel pour organiser mon quotidien : agenda, tâches, formation, budget, famille et jeux vidéo, le tout avec une interface inspirée des vaisseaux spatiaux de science-fiction.

Projet personnel réalisé pendant ma reconversion comme **concepteur développeur d'applications**.

## 🛠️ Stack technique

- **Svelte 5** (runes : `$state`, `$props`)
- **Vite** pour le développement et le build
- **Lucide** pour les icônes
- **PocketBase** pour la base de données et l'API
- **Netlify** pour l'hébergement, avec déploiement automatique à chaque fusion dans `main`
- **Mode démo** (`VITE_DEMO_MODE=true`) : les données passent par des adaptateurs interchangeables (PocketBase ou navigateur)

## ✨ Fonctionnalités

- [x] Mise en page : menu latéral, en-tête, contenu
- [x] Navigation entre les pages
- [x] Page d'accueil avec widgets
- [x] Agenda (PocketBase) : ajout et suppression de rendez-vous, frise de la journée, statuts automatiques
- [x] Page Famille : prochains rendez-vous avec compte à rebours
- [x] Page Tâches : ajouter, cocher, supprimer, compteur, sauvegarde dans le navigateur (localStorage)
- [x] Tâches enregistrées dans une base de données PocketBase (CRUD complet)
- [x] Widget météo connecté à une vraie API (Open-Meteo)
- [x] Widget Spotify « Musique à bord » : connexion OAuth (PKCE), morceau en cours, lecture/pause, morceau suivant
- [x] Bibliothèque de jeux vidéo (PocketBase) : jaquettes, statuts, ajout de jeux, lancement Steam et Battle.net
- [x] Connexion sécurisée au dashboard
- [x] Toutes les pages en style vaisseau. 🚀
- [x] Paramètre d'accessibilité : réduire les animations
- [x] Version mobile, avec barre de navigation en bas de l'écran
- [x] Application installable (PWA) : icône, plein écran
- [x] Accès privé depuis le téléphone en HTTPS (Tailscale)
- [x] Démo en ligne avec des données fictives
- [ ] Pages Formation et Budget
- **SHONSU CORE** : petit serveur Node.js (Express), dans `server/`
- **Agenda Google** : lecture seule, l'adresse secrète reste côté serveur

Pour lancer SHONSU CORE : copier `server/.env.example` en `server/.env`, le remplir, puis `cd server`, `npm install` et `npm run dev`.


## 💻 Installation

```bash
git clone https://github.com/Alexandrelignereux-jpg/shonsu-dashboard.git
cd shonsu-dashboard
npm install
```

**1. Lancer la base de données** : télécharger PocketBase depuis [pocketbase.io](https://pocketbase.io/docs/), placer l'exécutable dans le dossier `pocketbase/`, puis :

```bash
cd pocketbase
./pocketbase serve
```

La structure de la base est créée automatiquement grâce aux fichiers de `pocketbase/pb_migrations`.

**2. Lancer le dashboard**, dans un autre terminal :

```bash
npm run dev
```

Puis ouvrir l'adresse affichée dans le terminal (par défaut http://localhost:5173).

## 📚 Ce que j'apprends avec ce projet

- Découper une interface en composants réutilisables
- Gérer l'état d'une application avec les runes de Svelte 5
- Organiser le CSS (variables globales, styles par composant)
- Travailler avec git : branches, commits clairs, pull requests.