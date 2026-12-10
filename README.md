# web-system-development

Repositorio de la asignatura **Web System Development** .

## Estructura

```
web-system-development/
├── README.md
├── exercises/
│   ├── 01/
│   │   ├── index.html
│   │   ├── Javier.html
│   │   └── Alfonso.html
│   ├── 02/
│   │   ├── index.html
│   │   ├── Javier.html
│   │   └── Alfonso.html
│   │   ├── public/
│   │   │   └── images/
│   │   └── src/
│   │       └── style.css
│   ├── 03/
│   │   ├── index.html
│   │   ├── package.json
│   │   └── src/
│   │       ├── calculations.js
│   │       ├── main.js
│   │       └── style.css
│   ├── 04/
│   │   ├── package.json
│   │   ├── index.html
│   │   └── src/
│   ├── 05/
│   │   ├── package.json
│   │   ├── index.js
│   │   ├── public/
│   │   │   └── index.html
│   │   └── requests/
│   │       └── books.http
│   └── 07/
│       ├── package.json
│       ├── index.js
│       ├── .env.example
│       ├── controllers/
│       ├── middlewares/
│       ├── models/
│       ├── routes/
│       ├── schemas/
│       └── requests/
│           └── auth.http
└── project/
```

- `exercises/` — una carpeta por cada ejercicio del curso.
- `project/` — proyecto final **Mi Biblioteca** (frontend React + backend Express + PostgreSQL). Instrucciones en [project/README.md](project/README.md).

## Ejecutar el ejercicio 01

```
cd exercises/01
npm install
npm run dev
```

Después abre http://localhost:5173

## Ejecutar el ejercicio 02

```
cd exercises/02
npm install
npm run dev
```

Después abre http://localhost:5173

## Ejecutar el ejercicio 03

```
cd exercises/03
npm install
npm run dev
```

Después abre http://localhost:5173

## Ejecutar el ejercicio 04

```
cd exercises/04
npm install
npm run dev
```

Después abre http://localhost:5173

## Ejecutar el ejercicio 05 (Books REST API)

```
cd exercises/05
npm install
npm run dev
```

Después abre http://localhost:3000 para la página de bienvenida o http://localhost:3000/books para la API.

## Ejecutar el ejercicio 07 (Autenticación con JWT)

```
cd exercises/07
npm install
cp .env.example .env   # y pon en SECRET una cadena larga y aleatoria
npm run dev
```

La API escucha en http://localhost:3000 con los endpoints `POST /signup`, `POST /login` y `GET /profile` (este último necesita `Authorization: Bearer <token>`). Hay peticiones de ejemplo en [exercises/07/requests/auth.http](exercises/07/requests/auth.http).

