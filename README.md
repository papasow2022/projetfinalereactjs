# 📝 Gestionnaire de Tâches React

Une application moderne de gestion de tâches développée avec React, offrant une interface utilisateur élégante et des fonctionnalités complètes pour organiser votre quotidien.

![React](https://img.shields.io/badge/React-19.1.1-blue.svg)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.13-38B2AC.svg)
![Vite](https://img.shields.io/badge/Vite-7.1.2-646CFF.svg)
![Jest](https://img.shields.io/badge/Jest-30.1.3-C21325.svg)

## 🚀 Démo en ligne

[![Déployé sur Vercel](https://img.shields.io/badge/Déployé%20sur-Vercel-000000.svg)](https://votre-lien-vercel.com)

## ✨ Fonctionnalités

### 🎯 Gestion des tâches
- ✅ **Ajouter** de nouvelles tâches
- ✏️ **Modifier** le titre des tâches existantes
- 🗑️ **Supprimer** des tâches individuelles
- ☑️ **Marquer** les tâches comme terminées/non terminées
- 🧹 **Supprimer toutes** les tâches terminées

### 🔍 Filtrage et organisation
- 📋 **Toutes** les tâches
- ⏳ **Tâches actives** (non terminées)
- ✅ **Tâches terminées**
- 📊 **Statistiques** en temps réel (Total, Faites, Restantes)

### 💾 Persistance des données
- 🔄 **Sauvegarde automatique** dans le navigateur (localStorage)
- 🔄 **Restauration** des données au rechargement de la page

### 🎨 Interface utilisateur
- 🌈 **Design moderne** avec gradients et animations
- 📱 **Responsive** - fonctionne sur mobile et desktop
- ⚡ **Performance optimisée** avec React.memo et useCallback
- 🎭 **Animations fluides** et transitions

## 🛠️ Technologies utilisées

- **React 19.1.1** - Framework JavaScript pour l'interface utilisateur
- **React Router 7.8.2** - Navigation entre les pages
- **Tailwind CSS 4.1.13** - Framework CSS pour le styling
- **Vite 7.1.2** - Outil de build et serveur de développement
- **Jest 30.1.3** - Framework de tests
- **React Testing Library** - Tests d'interface utilisateur

## 📦 Installation

### Prérequis
- Node.js (version 16 ou supérieure)
- npm ou yarn

### Étapes d'installation

1. **Cloner le repository**
   ```bash
   git clone https://github.com/votre-username/projetfinalreact.git
   cd projetfinalreact
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Lancer le serveur de développement**
   ```bash
   npm run dev
   ```

4. **Ouvrir dans le navigateur**
   ```
   http://localhost:5173
   ```

## 🧪 Tests

L'application inclut une suite de tests complète avec **26 tests** couvrant tous les composants et fonctionnalités.

### Lancer les tests
```bash
# Tous les tests
npm test

# Tests en mode watch
npm run test:watch

# Tests avec couverture
npm run test:coverage
```

### Couverture des tests
- ✅ **TaskForm** - Ajout de tâches et validation
- ✅ **TaskItem** - Modification, suppression, toggle
- ✅ **TasksPage** - Filtres, statistiques, gestion d'état
- ✅ **useLocalStorage** - Persistance des données

## 🏗️ Scripts disponibles

```bash
# Développement
npm run dev          # Serveur de développement

# Build
npm run build        # Build de production
npm run preview      # Prévisualisation du build

# Tests
npm test             # Lancer les tests
npm run test:watch   # Tests en mode watch
npm run test:coverage # Tests avec couverture

# Qualité du code
npm run lint         # Vérification ESLint
```

## 📁 Structure du projet

```
src/
├── components/          # Composants réutilisables
│   ├── TaskForm.jsx    # Formulaire d'ajout de tâche
│   ├── TaskItem.jsx    # Élément de tâche individuel
│   ├── TaskList.jsx    # Liste des tâches
│   ├── TaskStats.jsx   # Statistiques des tâches
│   └── __tests__/      # Tests des composants
├── pages/              # Pages de l'application
│   ├── TasksPage.jsx   # Page principale des tâches
│   └── __tests__/      # Tests des pages
├── hooks/              # Hooks personnalisés
│   ├── useLocalStorage.js # Hook de persistance
│   └── __tests__/      # Tests des hooks
├── App.jsx             # Composant principal
├── main.jsx            # Point d'entrée
└── index.css           # Styles globaux
```

## 🎯 Fonctionnalités détaillées

### Mode édition des tâches
- Cliquez sur **"Modifier"** pour éditer une tâche
- Utilisez **Entrée** pour sauvegarder
- Utilisez **Échap** pour annuler
- Sauvegarde automatique en cliquant ailleurs

### Filtres intelligents
- **Toutes** : Affiche toutes les tâches
- **Actives** : Affiche uniquement les tâches non terminées
- **Faites** : Affiche uniquement les tâches terminées

### Optimisations de performance
- **React.memo** sur tous les composants
- **useCallback** pour les fonctions
- **useMemo** pour les calculs coûteux
- **Découpage en composants** pour la réutilisabilité

## 🚀 Déploiement

### Vercel (Recommandé)
1. Connectez votre repository GitHub à Vercel
2. Vercel détectera automatiquement Vite
3. Le déploiement se fait automatiquement à chaque push

### Netlify
1. Build command: `npm run build`
2. Publish directory: `dist`
3. Déployez depuis votre repository Git

### Build manuel
```bash
npm run build
# Les fichiers de production sont dans le dossier dist/
```

## 📸 Captures d'écran

### Page d'accueil
![Page d'accueil](screenshots/homepage.png)
*Interface d'accueil avec navigation et design moderne*

### Gestion des tâches
![Page des tâches](screenshots/tasks-page.png)
*Interface complète de gestion des tâches avec filtres et statistiques*

### Mode édition
![Mode édition](screenshots/edit-mode.png)
*Mode édition d'une tâche avec boutons de sauvegarde/annulation*

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. Fork le projet
2. Créez une branche pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👨‍💻 Auteur

**Votre Nom**
- GitHub: [@votre-username](https://github.com/votre-username)
- Email: votre.email@example.com

## 🙏 Remerciements

- [React](https://reactjs.org/) - Framework JavaScript
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS
- [Vite](https://vitejs.dev/) - Outil de build
- [Jest](https://jestjs.io/) - Framework de tests

---

⭐ N'hésitez pas à donner une étoile si ce projet vous a aidé !