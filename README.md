# Backend del Concesionario - Aplicaciones Web

API REST desarrollada con **Node.js**, **Express**, **Mongoose**, **Multer** y **MongoDB 8 (Docker)** ejecutándose en el puerto **`3600`**.

---

## 1. Requisitos previos y replicación de emergencia

### Requisitos
* **Node.js** (v20 o superior) y **npm**
* **Docker** y **Docker Compose**

### Replicación rápida (desde este repositorio)
```bash
# 1. Clonar el repositorio y entrar al proyecto
git clone https://github.com/Andro2k/backend-aplicaciones-web.git
cd backend-aplicaciones-web

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cat << 'ENV' > .env
PORT=3600
MONGO_URI=mongodb://localhost:27017/concesionario
ENV

# 4. Levantar MongoDB con Docker Compose
docker compose -f mongodb/docker-compose.yml up -d

# 5. Arrancar el servidor en modo desarrollo
npm start
```

### Replicación desde cero
```bash
mkdir -p backend/{controllers,models,mongodb,routes,uploads} && cd backend
npm init -y
npm i express body-parser mongoose multer dotenv
npm i -D nodemon
npm pkg set scripts.start="nodemon index.js"
```

---

## 2. Arquitectura y estructura del proyecto

```text
Cliente (Postman / Angular / curl)
   │
   ▼
index.js ──────────► Carga .env, conecta Mongoose a MongoDB (:27017/concesionario) y arranca el servidor
   │
   ▼
app.js ────────────► Aplica middlewares globales: body-parser (req.body) y cabeceras CORS
   │
   ▼
routes/concesionario.routes.js ──► Asocia Método + URL → Controlador (y Multer en uploads/)
   │
   ▼
controllers/auto.controller.js ──► Valida datos, gestiona archivos con fs/path y llama al modelo
   │
   ▼
models/auto.js ────► Esquema Mongoose (marca, modelo, color, anio, precio, imagen) → Colección autos
```

### Archivos del repositorio
```text
backend/
├── controllers/
│   └── auto.controller.js       # Lógica CRUD y validación/entrega de imágenes
├── models/
│   └── auto.js                  # Esquema y modelo de Mongoose
├── mongodb/
│   └── docker-compose.yml       # Contenedor MongoDB 8 con volumen persistente
├── routes/
│   └── concesionario.routes.js  # Definición de los 8 endpoints y middleware Multer
├── uploads/                     # Almacenamiento local de imágenes (ignorado en Git)
├── .env                         # Variables de entorno locales (PORT y MONGO_URI)
├── app.js                       # Configuración de Express, CORS y body-parser
├── index.js                     # Conexión a MongoDB y arranque en puerto 3600
└── package.json                 # Dependencias y script "start" con nodemon
```

---

## 3. Endpoints de la API

| Método | Ruta | Función | Qué hace | Respuesta esperada |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/inicio` | `inicio` | Mensaje de bienvenida | `200 { message }` |
| `GET` | `/autos` | `getAutos` | Lista todos los autos registrados | `200 { autos }` / `404` |
| `POST` | `/guardar-auto` | `saveAuto` | Crea un nuevo auto (`imagen: null`) | `201 { auto }` |
| `GET` | `/auto/:id` | `getAuto` | Obtiene un auto por su `_id` | `200 { auto }` / `404` |
| `PUT` | `/auto/:id` | `updateAuto` | Actualiza los datos de un auto | `200 { auto }` / `404` |
| `DELETE` | `/auto/:id` | `deleteAuto` | Elimina un auto de la colección | `200 { auto }` / `404` |
| `POST` | `/subir-imagen/:id` | `uploadImagen` | Sube y vincula la foto de un auto (`form-data`, campo `imagen`) | `200 { auto }` / `400` / `404` |
| `GET` | `/get-imagen/:imagen` | `getImagen` | Devuelve el archivo físico de imagen | Archivo / `404` |

---

## 4. Mejoras técnicas aplicadas

- [x] **Validación de colección vacía (`getAutos`):** Corregido `autos.length === 0` para responder `404` cuando no hay registros.
- [x] **Compatibilidad multiplataforma (Linux/macOS/Windows):** Uso de `path.basename` y `path.extname` en lugar de `split('\\')`.
- [x] **Códigos de estado HTTP adecuados:** Respuesta `400 Bad Request` si no se envía archivo o si la extensión no es `.png`, `.jpg`, `.jpeg` o `.gif` (eliminando el archivo temporal con `fs.unlink`), y `404 Not Found` cuando el auto o la imagen no existen.
- [x] **Middleware moderno de archivos:** Migración de `connect-multiparty` (deprecado) a `multer`.
- [x] **Variables de entorno y contenedorización:** Puerto y URI de MongoDB desacoplados en `.env` y base de datos lista mediante `mongodb/docker-compose.yml`.

---

## 5. Comandos útiles

```bash
# Levantar / detener MongoDB desde la raíz de backend
docker compose -f mongodb/docker-compose.yml up -d
docker compose -f mongodb/docker-compose.yml stop

# Iniciar servidor en desarrollo
npm start

# Prueba rápida de creación de auto
curl -X POST http://localhost:3600/guardar-auto \
  -H "Content-Type: application/json" \
  -d '{"marca":"Kia","modelo":"Rio","color":"rojo","anio":2024,"precio":18500}'
```
