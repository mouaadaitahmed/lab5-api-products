# Lab 5 - API REST CRUD avec Node.js et Express

API REST de gestion de produits avec Node.js et Express. Les données sont stockées en mémoire et la documentation est disponible avec Swagger.

## Contenu

- `src/` : code source (model, repository, service, controller, routes, middlewares)
- `src/docs/swagger-output.json` : documentation Swagger
- `postman/` : collection Postman exportée

## Structure du projet

```text
api-products/
├── postman/
│   └── LAB5 - API Products.postman_collection.json
├── src/
│   ├── controllers/
│   │   └── product.controller.js
│   ├── docs/
│   │   └── swagger-output.json
│   ├── middlewares/
│   │   ├── errorHandler.js
│   │   └── product.validator.js
│   ├── models/
│   │   └── Product.js
│   ├── repositories/
│   │   └── product.repository.js
│   ├── routes/
│   │   └── product.routes.js
│   ├── services/
│   │   └── product.service.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── swagger.js
```

## Lancer le projet

Prérequis : Node.js 18 ou plus.

Installer les dépendances :
```bash
npm install
```

## Configuration

Créer un fichier `.env` à partir de `.env.example` :

```bash
cp .env.example .env
```

Variable disponible :

```env
PORT=3000
```

## Lancement

Mode normal :

```bash
npm start
```

Mode développement avec redémarrage automatique :

```bash
npm run dev
```

Mettre à jour la documentation Swagger :

```bash
npm run swagger
```

Le serveur démarre par défaut sur :

```text
http://localhost:3000
```

Documentation Swagger :

```text
http://localhost:3000/api-docs
```

## Endpoints

| Méthode | Endpoint | Description |
|---|---|---|
| GET | `/` | Tester le serveur |
| GET | `/api/products` | Récupérer tous les produits |
| GET | `/api/products?category=Électronique` | Filtrer les produits par catégorie |
| GET | `/api/products/:id` | Récupérer un produit par son identifiant |
| POST | `/api/products` | Créer un produit |
| PUT | `/api/products/:id` | Remplacer un produit |
| PATCH | `/api/products/:id` | Modifier partiellement un produit |
| DELETE | `/api/products/:id` | Supprimer un produit |
| GET | `/api-docs` | Ouvrir la documentation Swagger |
| GET | `/api-docs.json` | Récupérer la documentation au format JSON |

## Exemples avec curl

Récupérer tous les produits :

```bash
curl http://localhost:3000/api/products
```

Filtrer par catégorie :

```bash
curl "http://localhost:3000/api/products?category=Électronique"
```

Récupérer un produit :

```bash
curl http://localhost:3000/api/products/1
```

Créer un produit :

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Clavier mécanique",
    "description": "Clavier mécanique rétroéclairé",
    "price": 79.99,
    "category": "Électronique",
    "stock": 25
  }'
```

Remplacer un produit :

```bash
curl -X PUT http://localhost:3000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptop Dell XPS 15",
    "description": "Ordinateur portable Dell XPS 15",
    "price": 1199.99,
    "category": "Électronique",
    "stock": 8
  }'
```

Modifier le prix et le stock :

```bash
curl -X PATCH http://localhost:3000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "price": 1149.99,
    "stock": 7
  }'
```

Supprimer un produit :

```bash
curl -X DELETE http://localhost:3000/api/products/1
```

## Format des réponses

Réponse réussie :

```json
{
  "success": true,
  "data": {}
}
```

Liste de produits :

```json
{
  "success": true,
  "count": 3,
  "data": []
}
```

Erreur de validation :

```json
{
  "success": false,
  "errors": [
    {
      "field": "name",
      "message": "Le nom du produit est requis"
    }
  ]
}
```

## Validation

Pour la création d'un produit :

- `name` : requis, entre 3 et 100 caractères
- `description` : optionnelle, 500 caractères maximum
- `price` : requis, nombre supérieur à 0
- `category` : requise
- `stock` : optionnel, entier supérieur ou égal à 0

## Tester avec Postman

1. Lancer l'API.
2. Dans Postman, cliquer sur **Import** et choisir le fichier du dossier `postman/`.
3. Lancer les requêtes dans l'ordre : liste des produits, produit par id, création, modification, puis suppression.

Les produits sont gardés en mémoire, donc ils sont réinitialisés à chaque redémarrage de l'application.
