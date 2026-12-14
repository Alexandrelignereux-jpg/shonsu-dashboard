# 🚀 Shonsu Dashboard

Tableau de bord personnel pour organiser mon quotidien : agenda, tâches, formation, budget, famille et jeux vidéo, le tout avec une interface inspirée des vaisseaux spatiaux de science-fiction.

Projet personnel réalisé pendant ma reconversion comme **concepteur développeur d'applications**.

## 🛠️ Stack technique

- **Svelte 5** (runes : `$state`, `$props`)
- **Vite** pour le développement et le build
- **Lucide** pour les icônes
- À venir : **PocketBase** pour la base de données

## ✨ Fonctionnalités

- [x] Interface « pont de vaisseau » : cadrans animés, radar, bordure d'énergie, fond spatial
- [x] Mise en page : menu latéral, en-tête, contenu
- [x] Navigation entre les pages
- [x] Page d'accueil avec widgets
- [x] Page Agenda (première version)
- [x] Page Tâches : ajouter, cocher, supprimer, compteur, sauvegarde dans le navigateur (localStorage)
- [ ] Sauvegarde des données avec PocketBase
- [x] Widget météo connecté à une vraie API (Open-Meteo)
- [ ] Pages Formation, Budget, Famille, Jeux vidéo
- [ ] Version en ligne avec des données de démonstration

## 💻 Installation

```bash
git clone https://github.com/Alexandrelignereux-jpg/shonsu-dashboard.git
cd shonsu-dashboard
npm install
npm run dev
```

Puis ouvrir l'adresse affichée dans le terminal (par défaut http://localhost:5173).

## 📚 Ce que j'apprends avec ce projet

- Découper une interface en composants réutilisables
- Gérer l'état d'une application avec les runes de Svelte 5
- Organiser le CSS (variables globales, styles par composant)
- Travailler avec git : branches, commits clairs, pull requests.