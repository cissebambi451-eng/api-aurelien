# TP API REST

## Description
API REST développée avec Node.js, Express et SQLite.

---

## Middlewares

Des middlewares de validation ont été mis en place pour vérifier que les champs obligatoires sont bien renseignés avant d'accéder aux routes.

- **checkName** : vérifie que le champ `name` est renseigné (routes authors)
- **checkTitle** : vérifie que le champ `title` est renseigné (routes articles)
- **checkContent** : vérifie que le champ `content` est renseigné (routes articles)
- **checkAuthor_id** : vérifie que le champ `author_id` est renseigné (routes articles)

Si un champ est manquant, l'API retourne une erreur **400** avec un message explicatif.

---

## Routes Authors

### GET /authors
Récupère tous les auteurs de la base de données.

### POST /authors
Ajoute un nouvel auteur.
- Le champ **name** est obligatoire (middleware checkName)

---

## Routes Articles

### GET /articles
Récupère tous les articles.

### GET /articles/:id
Récupère un article par son ID.

### GET /articles/enrichie
Récupère tous les articles avec le nom de l'auteur (JOIN).

### POST /articles
Ajoute un nouvel article.
- Le champ **title** est obligatoire
- Le champ **content** est obligatoire
- Le champ **author_id** est obligatoire et doit correspondre à un auteur existant

### PUT /articles/:id
Modifie un article existant par son ID.

### DELETE /articles/:id
Supprime un article par son ID.

## Screenshots

![](./image-1.png)
![](./image-2.png)
![](./image-3.png)
![](./image-4.png)
![](./image-5.png)
![](./image-6.png)
![](./image-7.png)
![](./image-8.png)
![](./image-9.png)
![](./image-10.png)
![](./image-11.png)
![](./image.png)


