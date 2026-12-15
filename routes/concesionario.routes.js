const express = require('express');
const multer = require('multer');
const autoController = require('../controllers/auto.controller');

const router = express.Router();
const upload = multer({ dest: './uploads' });

router.get('/inicio', autoController.inicio);
router.get('/autos', autoController.getAutos);
router.post('/guardar-auto', autoController.saveAuto);
router.get('/auto/:id', autoController.getAuto);
router.put('/auto/:id', autoController.updateAuto);
router.delete('/auto/:id', autoController.deleteAuto);
router.post('/subir-imagen/:id', upload.single('imagen'), autoController.uploadImagen);
router.get('/get-imagen/:imagen', autoController.getImagen);

module.exports = router;
