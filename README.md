# Portfolio de Princio Kwassi DOKPO

Landing page professionnelle d'une seule page : **React + Vite + Tailwind CSS**, avec un backend **Express** optionnel pour le formulaire de contact. Aucune base de données, aucune authentification.

## Stack

- **Frontend** : React 19, Vite 8, Tailwind CSS 4, i18next.
- **Backend** : Node.js, Express 5, Nodemailer.
- **Contenu** : données locales dans `frontend/src/data/` et traductions FR/EN dans `frontend/src/i18n/locales/`.

## Structure

```
portfolio/
├── frontend/
│   ├── public/
│   │   ├── images/          Captures des projets (SVG de démonstration)
│   │   ├── cv.pdf           CV téléchargeable (fichier de démonstration)
│   │   └── favicon.svg
│   └── src/
│       ├── components/      Navbar, Button, ProjectCard, Reveal, SectionTitle, toggles, Icons
│       ├── i18n/            index.js + locales/fr.js, en.js
│       ├── sections/        Hero, About, Skills, Projects, Experience, Contact
│       └── data/            profile.js, skills.js, projects.js, experience.js
└── backend/
    └── src/
        ├── routes/
        ├── controllers/
        ├── services/
        ├── middlewares/
        ├── app.js
        └── server.js
```

## Prérequis

- **Node.js >= 22.12** (testé avec Node 24).
- npm.

## Installation et lancement

Depuis la racine du projet, installer les dépendances des deux applications puis lancer l'ensemble en une commande :

```bash
npm install
npm run install:all   # installe frontend + backend
npm run dev           # lance frontend (5173) et backend (4000)
```

Scripts racine disponibles :

| Script               | Rôle                                             |
| -------------------- | ------------------------------------------------ |
| `npm run dev`        | Lance le frontend et le backend en parallèle     |
| `npm run dev:frontend` | Lance uniquement le frontend (Vite)            |
| `npm run dev:backend`  | Lance uniquement le backend (Express)          |
| `npm run build`      | Build de production du frontend                  |
| `npm run start`      | Démarre le backend en production                 |
| `npm run install:all` | Installe les dépendances frontend et backend    |

### Frontend seul

```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
```

Build de production :

```bash
npm run build      # génère frontend/dist
npm run preview    # prévisualise le build
```

### Backend (optionnel)

```bash
cd backend
npm install
cp .env.example .env      # PowerShell : Copy-Item .env.example .env
npm run dev               # http://localhost:4000
```

En développement, Vite redirige automatiquement `/api` vers `http://localhost:4000`.

Pour tester le formulaire **sans SMTP réel**, mettez `MAIL_TRANSPORT=json` dans `backend/.env` : la route répond `200` et l'e-mail est affiché dans la console du serveur. En production, utilisez `MAIL_TRANSPORT=smtp` avec de vrais identifiants.

## Personnaliser le contenu

Les textes visibles sont dans `frontend/src/i18n/locales/` et les données structurées dans `frontend/src/data/` :

| Fichier                | Contenu                                                              |
| ---------------------- | -------------------------------------------------------------------- |
| `i18n/locales/fr.js`   | Tous les textes français : interface, projets, parcours, métadonnées |
| `i18n/locales/en.js`   | Le même contenu en anglais                                           |
| `data/profile.js`      | Nom, e-mail, GitHub, LinkedIn, CV, années d'expérience               |
| `data/projects.js`     | Identifiants, technologies, images et liens des projets              |
| `data/skills.js`       | Identifiants de catégories et technologies                           |
| `data/experience.js`   | Identifiants et types d'expériences                                  |

- **Textes** : modifiez toujours `fr.js` et `en.js` ensemble en conservant les mêmes clés.
- **Images** : déposez vos captures dans `frontend/public/images/` et référencez-les (ex. `/images/mon-projet.jpg`). Les trois SVG fournis sont des placeholders.
- **CV** : remplacez `frontend/public/cv.pdf` par votre vrai CV. Le bouton pointe déjà vers `/cv.pdf`.
- **Couleurs** : modifiez les variables `:root` (thème clair) et `.dark` (thème sombre) dans `frontend/src/index.css`.
- **Polices** : Inter et JetBrains Mono sont chargées depuis Google Fonts dans `frontend/index.html`.
- **SEO** : mettez à jour `meta.title` et `meta.description` dans les locales, ainsi que les balises statiques de `frontend/index.html`.

## Langues et thème

- Deux langues : **français** (par défaut) et **anglais**, via i18next et react-i18next.
- Le bouton globe de la navbar bascule la langue et enregistre le choix dans `localStorage` (`portfolio-lang`).
- Le bouton soleil/lune bascule entre thème **sombre** (par défaut) et **clair**, enregistré dans `portfolio-theme`.
- Le script inline de `frontend/index.html` applique le thème avant le rendu pour éviter un flash.
- `document.documentElement.lang`, le titre et les métadonnées sont mis à jour au changement de langue.
- Pour ajouter une langue : dupliquer un fichier de locale, l'ajouter dans `src/i18n/index.js` et adapter le bouton de langue.

## Formulaire de contact

- `POST /api/contact` reçoit `name`, `email`, `subject`, `message`.
- Validation côté serveur (types, longueurs, format de l'e-mail) et **honeypot** `website`.
- Limitation à **5 envois par IP toutes les 15 minutes**.
- Corps JSON limité à **10 ko**.
- Envoi via SMTP (Nodemailer), avec suppression des retours à la ligne dans les en-têtes (anti-injection).
- `GET /api/health` vérifie que le serveur répond.
- Les identifiants SMTP restent dans `backend/.env` et ne sont **jamais** exposés au frontend.
- Helmet, CORS limité à l'origine du frontend, `x-powered-by` désactivé.

### Variables d'environnement du backend

| Variable       | Description                                                             |
| -------------- | ----------------------------------------------------------------------- |
| `PORT`         | Port d'écoute (4000 par défaut)                                          |
| `CORS_ORIGIN`  | Origine(s) autorisée(s), séparées par des virgules                       |
| `TRUST_PROXY`  | Nombre de proxys de confiance (ex. `1` derrière Vercel/Render/Railway)  |
| `MAIL_TRANSPORT` | `smtp` (prod) ou `json` (test local)                                  |
| `SMTP_HOST`    | Hôte SMTP                                                               |
| `SMTP_PORT`    | Port SMTP (587 par défaut, 465 pour TLS)                                |
| `SMTP_SECURE`  | `true` pour une connexion TLS directe                                   |
| `SMTP_USER`    | Utilisateur SMTP                                                        |
| `SMTP_PASS`    | Mot de passe ou mot de passe d'application                              |
| `CONTACT_TO`   | Adresse qui reçoit les messages                                         |
| `CONTACT_FROM` | Expéditeur affiché, autorisé par le fournisseur SMTP                    |

## Déploiement

### Frontend sur Vercel

1. Importer le dépôt et choisir **`frontend`** comme *Root Directory*.
2. Build command : `npm run build` — Output directory : `dist`.
3. Ajouter la variable `VITE_API_URL` avec l'URL publique du backend (ex. `https://mon-api.onrender.com`).
4. Redéployer.

Sans `VITE_API_URL`, le frontend appelle `/api` sur son propre domaine ; il faut alors un rewrite vers le backend ou héberger les deux ensemble.

### Backend séparé (Render, Railway, Fly.io, VPS…)

1. Root directory : `backend`, build : `npm install`, start : `npm start`.
2. Définir les variables de `backend/.env.example` sur la plateforme.
3. Mettre `CORS_ORIGIN` à l'URL exacte du frontend Vercel et `TRUST_PROXY=1`.
4. Utiliser `MAIL_TRANSPORT=smtp` avec un vrai fournisseur SMTP.

## Accessibilité et performances

- Thèmes clair et sombre avec préférence persistée, contrastes vérifiés, focus visibles.
- Toggles langue/thème accessibles (`aria-label`, `aria-pressed`).
- Navigation fixe, ancres avec défilement fluide, menu mobile accessible (Échap, `aria-expanded`, `aria-current`).
- Animations CSS légères, apparition au défilement via `IntersectionObserver`.
- `prefers-reduced-motion` respecté (animations et translations désactivées).
- Images en `loading="lazy"`, dimensions explicites, textes alternatifs.
- Formulaire avec libellés associés, erreurs `aria-invalid` / `aria-describedby`, statut `aria-live`.

## Vérifications rapides

```bash
# Frontend
cd frontend && npm run build

# Backend
cd backend
MAIL_TRANSPORT=json npm run dev
# puis dans un autre terminal :
curl http://localhost:4000/api/health
```

> Les projets, le CV et les coordonnées sont des placeholders : remplacez-les avant la mise en ligne.
