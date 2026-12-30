# Commande de repas

Application web de commande de repas en trois parties : une vitrine, une interface d'administration
et une API. Projet personnel d'apprentissage, 2025.

![Page d'accueil](docs/1-accueil.png)

| Dossier | Rôle | Technologies |
|---|---|---|
| `donuts/frontend` | Vitrine : menu par catégorie, panier, connexion | React, Vite |
| `donuts/admin` | Ajouter, lister et retirer des plats | React, Vite |
| `donuts/backend` | API des plats, envoi des images | Node.js, Express, MongoDB, Multer |

## Lancer le projet

Il faut Node.js et une base MongoDB (locale ou Atlas).

```bash
cd donuts/backend
npm install
cp .env.example .env        # puis y mettre l'adresse de sa base
npm run server              # http://localhost:4000

cd ../frontend && npm install && npm run dev
cd ../admin && npm install && npm run dev
```

## API

| Méthode | Route | Rôle |
|---|---|---|
| `GET` | `/api/food/list` | Lister les plats |
| `POST` | `/api/food/add` | Ajouter un plat avec son image |
| `POST` | `/api/food/remove` | Retirer un plat |

## Aperçu

| Menu | Plats | Panier |
|---|---|---|
| ![Catégories](docs/2-categories.png) | ![Plats](docs/3-plats.png) | ![Panier](docs/6-panier.png) |

## Limites

La connexion et le paiement ne sont pas reliés à l'API.
