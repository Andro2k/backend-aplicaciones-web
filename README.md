# Backend - Aplicaciones Web

Proyecto backend desarrollado con **Node.js**, **Express** y **MongoDB** para los talleres de la asignatura *Aplicaciones Web*.

---

## 1. Requisitos previos

Antes de replicar el proyecto en otro equipo, asegúrate de tener instalado:

* **Node.js** (v18 o superior) y **npm**
* **MongoDB** (instancia local activa o URI de conexión a MongoDB Atlas)

---

## 2. Replicación rápida (si ya tienes el código y `package.json`)

Si recuperas el repositorio o carpeta del proyecto con su archivo `package.json`, solo ejecuta:

```bash
# 1. Entrar al directorio del proyecto
cd backend

# 2. Reinstalar todas las dependencias registradas
npm install

# 3. Crear carpeta para archivos subidos (si no se incluyó en el respaldo)
mkdir -p uploads

# 4. Iniciar el servidor
node index.js
```

---

## 3. Replicación desde cero (en caso de pérdida total)

Si necesitas reconstruir la estructura base del proyecto desde cero en una terminal nueva:

```bash
# 1. Crear el directorio del proyecto y acceder a él
mkdir -p backend/uploads
cd backend

# 2. Inicializar el proyecto Node.js (genera package.json)
npm init -y

# 3. Instalar las dependencias principales del taller
npm i express body-parser mongoose connect-multiparty

# 4. (Opcional) Instalar nodemon para reinicio automático en desarrollo
npm i -D nodemon
```

> **Nota sobre advertencias de npm:** Al instalar `connect-multiparty`, la terminal mostrará un aviso `deprecated` y 3 vulnerabilidades reportadas por auditoría. Es comportamiento esperado en este entorno de práctica; **no ejecutes** `npm audit fix --force`.

---

## 4. Dependencias utilizadas

| Paquete | Función en el proyecto |
| :--- | :--- |
| `express` | Framework web para crear el servidor, rutas y middlewares HTTP. |
| `body-parser` | Parseo de cuerpos de peticiones entrantes (`JSON` y `x-www-form-urlencoded`). |
| `mongoose` | ODM para modelar esquemas y conectar con la base de datos MongoDB. |
| `connect-multiparty` | Middleware para procesar formularios `multipart/form-data` y subida de archivos. |

---

## 5. Estructura base recomendada

```text
backend/
├── controllers/     # Lógica de negocio y respuestas HTTP
├── models/          # Esquemas y modelos de Mongoose
├── routes/          # Definición de endpoints de la API
├── uploads/         # Directorio destino para archivos subidos
├── app.js           # Configuración de Express y middlewares
├── index.js         # Conexión a MongoDB y arranque del servidor
└── package.json     # Manifiesto del proyecto y dependencias
```

---

## 6. Comandos de ejecución

```bash
# Ejecución estándar
node index.js

# Ejecución en modo desarrollo (si instalaste nodemon)
npx nodemon index.js
```
