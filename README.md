# 🎬 App de Películas — TP N°2

Aplicación fullstack para gestionar una colección de películas favoritas.

**Materia:** Taller de Lenguajes de Programación III (React Native)  
**Alumno:** Garcia Diego 

---

## 🛠️ Tecnologías

| Capa | Tecnología |
|---|---|
| Frontend | React.js + Vite |
| Backend | Node.js + Express |
| Base de datos | MySQL + Sequelize |

---

## 🚀 Cómo ejecutar el proyecto

### Requisitos previos
- Node.js instalado
- MySQL corriendo localmente
- Una base de datos creada (ej: `peliculas_db`)

---

### Backend

```bash
cd backend
npm install
```

Creá un archivo `.env` basándote en `.env.example`:

```env
PORT=4000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=peliculas_db
DB_DIALECT=mysql
```

Iniciá el servidor:

```bash
npm run dev
```

El servidor corre en `http://localhost:4000`  
Sequelize crea las tablas automáticamente con `sync()`.

---

### Frontend

```bash
cd frontend
npm install
npm run dev
```

La app corre en `http://localhost:5173`

---

## 📡 Endpoints de la API

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/peliculas` | Listar todas las películas |
| GET | `/api/peliculas/:id` | Obtener una por ID |
| POST | `/api/peliculas` | Crear una nueva película |
| PUT | `/api/peliculas/:id` | Actualizar una película |
| DELETE | `/api/peliculas/:id` | Eliminar una película |

---

## 📁 Estructura del proyecto

```
/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── models/
│   │   │   └── peliculas.model.js
│   │   ├── controllers/
│   │   │   └── peliculas.controller.js
│   │   └── routes/
│   │       └── peliculas.routes.js
│   ├── index.js
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── PeliculaForm.jsx
    │   │   ├── PeliculaList.jsx
    │   │   ├── PeliculaItem.jsx
    │   │   └── SearchBar.jsx
    │   ├── services/
    │   │   └── peliculas.service.js
    │   ├── App.jsx
    │   └── App.css
    └── package.json
```