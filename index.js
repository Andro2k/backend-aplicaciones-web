require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');

const PORT = process.env.PORT || 3600;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/concesionario';

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Conexión a MongoDB establecida correctamente');
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Error al conectar con MongoDB:', err.message);
  });
