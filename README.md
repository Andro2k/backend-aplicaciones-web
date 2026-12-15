# Backend del Concesionario - Aplicaciones Web

API REST desarrollada con **Node.js**, **Express 4**, **Mongoose 8**, **MongoDB** y **connect-multiparty** ejecutándose en el puerto **`3600`**.

---

## 1. Requisitos previos y replicación de emergencia

### Requisitos
* **Node.js** (v18 o superior) y **npm**
* **MongoDB** activo localmente en `mongodb://localhost:27017`

### Replicación rápida (desde este repositorio)
```bash
git clone https://github.com/Andro2k/backend-aplicaciones-web.git
cd backend-aplicaciones-web
npm install
mkdir -p uploads
npm start
```

### Replicación desde cero (Paso 1)
```bash
mkdir -p backend/uploads && cd backend
npm init -y
npm i express body-parser mongoose connect-multiparty
npm i -D nodemon
```
> En `package.json`, agrega dentro de `"scripts"`: `"start": "nodemon index.js"`.

---

## 2. Arquitectura y flujo de una petición

```text
Cliente (Postman / Angular)
   │
   ▼
index.js ──────────► Conecta Mongoose a MongoDB (:27017/concesionario) y arranca app.listen(3600)
   │
   ▼
app.js ────────────► Aplica middlewares globales: body-parser (req.body) y cabeceras CORS
   │
   ▼
routes/concesionario.routes.js ──► Asocia Método + URL → Controlador (y multiparty en uploads/)
   │
   ▼
controllers/auto.controller.js ──► Valida datos, gestiona archivos con fs y llama al modelo
   │
   ▼
models/auto.js ────► Esquema Mongoose (marca, modelo, color, anio, precio, imagen) → Colección autos
```

### Estructura de archivos
```text
backend/
├── controllers/
│   └── auto.controller.js       # Lógica de negocio y respuestas HTTP
├── models/
│   └── auto.js                  # Esquema y modelo de Mongoose
├── routes/
│   └── concesionario.routes.js  # Definición de los 8 endpoints
├── uploads/                     # Almacenamiento local de imágenes
├── app.js                       # Configuración de Express, CORS y body-parser
├── index.js                     # Conexión a MongoDB y arranque en puerto 3600
└── package.json
```

---

## 3. Guía de construcción del proyecto

### Paso 2: Definir el modelo (`models/auto.js`)
```javascript
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const AutoSchema = Schema({
  marca: String,
  modelo: String,
  color: String,
  anio: Number,
  precio: Number,
  imagen: String
});

module.exports = mongoose.model('auto', AutoSchema);
```

### Paso 3: Escribir el controlador (`controllers/auto.controller.js`)
```javascript
saveAuto: async (req, res) => {
  const auto = new Auto(req.body);
  const guardado = await auto.save();
  return res.status(201).send({ auto: guardado });
}
```

### Paso 4: Declarar las rutas (`routes/concesionario.routes.js`)
```javascript
router.get('/inicio', ctrl.inicio);
router.get('/autos', ctrl.getAutos);
router.post('/guardar-auto', ctrl.saveAuto);
router.get('/auto/:id', ctrl.getAuto);
router.put('/auto/:id', ctrl.updateAuto);
router.delete('/auto/:id', ctrl.deleteAuto);
router.post('/subir-imagen/:id', multiparty({ uploadDir: './uploads' }), ctrl.uploadImagen);
router.get('/get-imagen/:imagen', ctrl.getImagen);
```

### Paso 5: Configurar la aplicación (`app.js`)
```javascript
app.use(bodyParser.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  next();
});
app.use('/', concesionarioRoutes);
```

### Paso 6: Conectar a MongoDB y arrancar (`index.js`)
```javascript
mongoose.connect('mongodb://localhost:27017/concesionario')
  .then(() => app.listen(3600))
  .catch(console.log);
```

### Paso 7: Probar la API
Inicia el servidor con `npm start` y envía una petición de prueba en Postman o Thunder Client:
* **Método:** `POST`
* **URL:** `http://localhost:3600/guardar-auto`
* **Body (JSON):**
```json
{
  "marca": "Kia",
  "modelo": "Rio",
  "color": "rojo",
  "anio": 2024,
  "precio": 18500
}
```

---

## 4. Endpoints de la API

| Método | Ruta | Función | Qué hace | Respuesta esperada |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/inicio` | `inicio` | Mensaje de bienvenida | `200 { message }` |
| `GET` | `/autos` | `getAutos` | Lista todos los autos registrados | `200 { autos }` |
| `POST` | `/guardar-auto` | `saveAuto` | Crea un nuevo auto (`imagen: null`) | `201 { auto }` |
| `GET` | `/auto/:id` | `getAuto` | Obtiene un auto por su `_id` | `200` / `404` |
| `PUT` | `/auto/:id` | `updateAuto` | Actualiza los datos de un auto | `200` / `404` |
| `DELETE` | `/auto/:id` | `deleteAuto` | Elimina un auto de la colección | `200` / `404` |
| `POST` | `/subir-imagen/:id` | `uploadImagen` | Sube y vincula la foto de un auto | `200 { auto }` |
| `GET` | `/get-imagen/:imagen` | `getImagen` | Devuelve el archivo de imagen | Archivo físico |

---

## 5. Correcciones y buenas prácticas por aplicar

- [ ] **Corregir typo en `getAutos`:** Cambiar `autos.lenght` por `autos.length` para que se evalúe correctamente y dispare el estado `404` cuando no existan registros.
- [ ] **Compatibilidad de rutas en Linux/macOS (`uploadImagen`):** Reemplazar `filePath.split('\\')` (exclusivo de Windows) por el módulo nativo `path`:
  ```javascript
  const path = require('path');
  const fileName = path.basename(filePath);
  const fileExt = path.extname(filePath).toLowerCase(); // Ej: '.png', '.jpg'
  ```
- [ ] **Códigos de estado HTTP en manejo de imágenes:**
  * Devolver `400` (Bad Request) cuando no se envíe archivo o la extensión no sea válida (en lugar de `200`).
  * Devolver `404` (Not Found) en `getImagen` si el archivo solicitado no existe en `uploads/`.
- [ ] **Limpieza de código:** Eliminar la doble importación del modelo (`const auto` y `var Auto` apuntan al mismo archivo) y borrar `hola.js` si no se utiliza.
- [ ] **Variables de entorno:** Extraer el puerto (`3600`) y la URI (`mongodb://localhost:27017/concesionario`) a variables de entorno (`process.env.PORT`, `process.env.MONGO_URI`).
