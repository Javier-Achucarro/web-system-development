# Mi Biblioteca

Aplicación web *full-stack* para gestionar tu biblioteca personal: guarda los libros que quieres leer, los que estás leyendo y los que ya has terminado, y valóralos.

Proyecto final de **Web System Development** (Universidad Loyola).

## Funcionalidades

- **Registro, login y logout** con contraseñas seguras (hash con bcrypt) y sesión con JWT.
- La sesión se guarda en `localStorage`: sigue abierta al recargar la página y se cierra sola si el token caduca (1 hora).
- **Rutas protegidas**: sin sesión no se puede entrar en "Mis libros"; cada usuario solo ve y modifica sus propios libros.
- **CRUD completo de libros**: crear, listar, ver, editar y borrar.
- Cada libro tiene título, autor, año, estado (*pendiente*, *leyendo* o *leído*) y una valoración de 1 a 5 estrellas si está leído.
- Resumen con el número de libros por estado y filtro por estado.
- Validación de formularios en el cliente y en el servidor, estados de carga y mensajes de error.

## Tecnologías

| Parte | Tecnologías |
|---|---|
| Frontend | React 19, Vite, React Router, Axios, CSS |
| Backend | Node.js, Express 5, Zod, bcrypt, jsonwebtoken, cors |
| Base de datos | PostgreSQL (con `pg`) en Docker |

## Estructura del proyecto

```
project/
├── backend/
│   ├── index.js                 ← arranca el servidor
│   ├── requests/api.http        ← peticiones de prueba (REST Client)
│   └── src/
│       ├── app.js               ← configuración de Express (middlewares y rutas)
│       ├── db/                  ← conexión (pool.js) y script de inicialización (populatedb.js)
│       ├── schemas/             ← esquemas de validación con Zod
│       ├── models/              ← consultas SQL
│       ├── controllers/         ← lógica de cada endpoint
│       ├── routes/              ← rutas de la API
│       ├── middlewares/         ← autenticación, logger, 404 y errores
│       └── utils/               ← funciones de ayuda
└── frontend/
    ├── index.html
    └── src/
        ├── main.jsx             ← punto de entrada
        ├── Routes.jsx           ← rutas del cliente
        ├── App.css              ← estilos
        ├── context/             ← sesión del usuario (AuthContext)
        ├── services/            ← peticiones a la API con Axios
        ├── components/          ← componentes reutilizables
        ├── pages/               ← una página por ruta
        └── utils/               ← validación y funciones de ayuda
```

## Puesta en marcha en local

Requisitos: **Node.js 20 o superior** y **Docker**.

### 1. Base de datos

```bash
docker run --name biblioteca-db -e POSTGRES_PASSWORD=mysecretpassword -e POSTGRES_DB=biblioteca -p 5432:5432 -d postgres
```

### 2. Backend

```bash
cd project/backend
npm install
cp .env.example .env     # y cambia el valor de SECRET
npm run seed             # crea las tablas y los datos de ejemplo
npm run dev              # http://localhost:3001
```

### 3. Frontend

En otra terminal:

```bash
cd project/frontend
npm install
npm run dev              # http://localhost:5173
```

### Usuarios de ejemplo

Los crea `npm run seed`:

| Usuario | Contraseña |
|---|---|
| `alice` | `Password123` |
| `bob` | `Password123` |

## Variables de entorno

### Backend (`backend/.env`, ver `.env.example`)

| Variable | Descripción | Ejemplo |
|---|---|---|
| `NODE_ENV` | `development` muestra el error real en las respuestas 500; `production` muestra uno genérico | `development` |
| `PORT` | Puerto del servidor | `3001` |
| `FRONTEND_URL` | Origen permitido por CORS | `http://localhost:5173` |
| `DB_HOST` | Host de PostgreSQL | `localhost` |
| `DB_PORT` | Puerto de PostgreSQL | `5432` |
| `DB_USER` | Usuario de PostgreSQL | `postgres` |
| `DB_PASSWORD` | Contraseña de PostgreSQL | `mysecretpassword` |
| `DB_NAME` | Nombre de la base de datos | `biblioteca` |
| `SECRET` | Secreto para firmar los JWT (cadena larga y aleatoria) | — |

El archivo `.env` no se sube al repositorio (está en `.gitignore`).

### Frontend

| Archivo | Variable | Uso |
|---|---|---|
| `.env.development` | `VITE_API_BASE_URL=http://localhost:3001/api` | `npm run dev` |
| `.env.production` | `VITE_API_BASE_URL=<URL del backend desplegado>/api` | `npm run build` |

## Base de datos

Dos tablas relacionadas **1 a N**: un usuario tiene muchos libros y cada libro pertenece a un único usuario. El script `backend/src/db/populatedb.js` crea el esquema.

```mermaid
erDiagram
    USERS ||--o{ BOOKS : "tiene"
    USERS {
        serial id PK
        varchar username UK "NOT NULL"
        varchar email "NOT NULL"
        varchar password "hash bcrypt"
        timestamp created_at
    }
    BOOKS {
        serial id PK
        varchar title "NOT NULL"
        varchar author "NOT NULL"
        integer year "0 - 9999"
        varchar status "pendiente | leyendo | leido"
        integer rating "1 - 5, opcional"
        integer user_id FK "ON DELETE CASCADE"
        timestamp created_at
    }
```

Restricciones:
- `username` es `UNIQUE`.
- `books.user_id` es una clave ajena a `users(id)` con `ON DELETE CASCADE`: si se borra un usuario, se borran sus libros.
- Los `CHECK` limitan `year` (0–9999), `status` (solo los tres estados) y `rating` (1–5).
- Todas las consultas son parametrizadas (`$1`, `$2`…) para evitar inyección SQL.

## API

URL base: `http://localhost:3001/api`. Todas las respuestas son JSON y los errores tienen la forma `{ "error": "mensaje" }`.

### Autenticación

#### `POST /users`: registro

Body:

```json
{ "username": "javier", "email": "javier@example.com", "password": "Password123" }
```

- `username`: entre 3 y 30 caracteres.
- `password`: mínimo 8 caracteres, con al menos una mayúscula, una minúscula y un número.

| Código | Respuesta |
|---|---|
| `201` | `{ "id": 3, "username": "javier", "email": "javier@example.com", "created_at": "..." }` |
| `400` | Datos no válidos |
| `409` | El nombre de usuario ya existe |

La contraseña y su hash nunca se devuelven.

#### `POST /users/login`: iniciar sesión

Body:

```json
{ "username": "javier", "password": "Password123" }
```

| Código | Respuesta |
|---|---|
| `200` | `{ "token": "eyJhbGciOi...", "id": 3, "username": "javier" }` |
| `400` | Faltan datos |
| `401` | Usuario o contraseña incorrectos |

El token incluye `id` y `username` y caduca en 1 hora.

### Libros (rutas protegidas)

Todas necesitan la cabecera `Authorization: Bearer <token>`. Sin token, o con un token caducado, modificado o mal firmado, responden `401`. Cada usuario solo accede a sus propios libros: el libro de otro usuario responde `404`.

Formato de un libro:

```json
{
  "id": 1,
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "year": 2008,
  "status": "leido",
  "rating": 4,
  "user_id": 1,
  "created_at": "2026-12-08T15:00:00.000Z"
}
```

| Método | Ruta | Body | Éxito | Errores |
|---|---|---|---|---|
| `GET` | `/books` | — | `200` + array de libros | `401` |
| `GET` | `/books/:id` | — | `200` + libro | `400` id no válido, `401`, `404` |
| `POST` | `/books` | libro | `201` + libro creado | `400` datos no válidos, `401` |
| `PUT` | `/books/:id` | libro | `200` + libro actualizado | `400`, `401`, `404` |
| `DELETE` | `/books/:id` | — | `204` sin contenido | `400`, `401`, `404` |

Body de `POST` y `PUT`:

```json
{ "title": "Dune", "author": "Frank Herbert", "year": 1965, "status": "leido", "rating": 5 }
```

- `title` y `author`: obligatorios.
- `year`: número entero entre 0 y 9999.
- `status`: `pendiente`, `leyendo` o `leido`.
- `rating`: entero de 1 a 5, o `null`.

Cualquier otra ruta responde `404 { "error": "Ruta no encontrada" }`.

Hay ejemplos de todas las peticiones en [backend/requests/api.http](backend/requests/api.http).
