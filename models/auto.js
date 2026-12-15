const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const AutoSchema = new Schema({
  marca: String,
  modelo: String,
  color: String,
  anio: Number,
  precio: Number,
  imagen: String
});

module.exports = mongoose.model('auto', AutoSchema);
