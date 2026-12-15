const fs = require('fs').promises;
const path = require('path');
const Auto = require('../models/auto');

const controller = {
  // 1. GET /inicio
  inicio: (req, res) => {
    return res.status(200).send({
      message: '<h1>Hola</h1>'
    });
  },

  // 2. GET /autos
  getAutos: async (req, res) => {
    try {
      const autos = await Auto.find({});

      if (!autos || autos.length === 0) {
        return res.status(404).send({ message: 'No hay autos para mostrar' });
      }

      return res.status(200).send({ autos });
    } catch (error) {
      return res.status(500).send({ message: 'Error al devolver los datos', error: error.message });
    }
  },

  // 3. POST /guardar-auto
  saveAuto: async (req, res) => {
    try {
      const { marca, modelo, color, anio, precio } = req.body;

      const auto = new Auto({
        marca,
        modelo,
        color,
        anio,
        precio,
        imagen: null
      });

      const autoGuardado = await auto.save();
      return res.status(201).send({ auto: autoGuardado });
    } catch (error) {
      return res.status(500).send({ message: 'Error al guardar el auto', error: error.message });
    }
  },

  // 4. GET /auto/:id
  getAuto: async (req, res) => {
    try {
      const { id } = req.params;
      const auto = await Auto.findById(id);

      if (!auto) {
        return res.status(404).send({ message: 'El auto no existe' });
      }

      return res.status(200).send({ auto });
    } catch (error) {
      if (error.name === 'CastError') {
        return res.status(404).send({ message: 'ID de auto no válido' });
      }
      return res.status(500).send({ message: 'Error al devolver los datos', error: error.message });
    }
  },

  // 5. PUT /auto/:id
  updateAuto: async (req, res) => {
    try {
      const { id } = req.params;
      const update = req.body;

      const autoActualizado = await Auto.findByIdAndUpdate(id, update, { new: true });

      if (!autoActualizado) {
        return res.status(404).send({ message: 'No existe el auto para actualizar' });
      }

      return res.status(200).send({ auto: autoActualizado });
    } catch (error) {
      if (error.name === 'CastError') {
        return res.status(404).send({ message: 'ID de auto no válido' });
      }
      return res.status(500).send({ message: 'Error al actualizar el auto', error: error.message });
    }
  },

  // 6. DELETE /auto/:id
  deleteAuto: async (req, res) => {
    try {
      const { id } = req.params;
      const autoEliminado = await Auto.findByIdAndDelete(id);

      if (!autoEliminado) {
        return res.status(404).send({ message: 'No se puede eliminar el auto porque no existe' });
      }

      return res.status(200).send({ auto: autoEliminado });
    } catch (error) {
      if (error.name === 'CastError') {
        return res.status(404).send({ message: 'ID de auto no válido' });
      }
      return res.status(500).send({ message: 'Error al eliminar el auto', error: error.message });
    }
  },

  // 7. POST /subir-imagen/:id
  uploadImagen: async (req, res) => {
    try {
      const { id } = req.params;

      if (!req.file) {
        return res.status(400).send({ message: 'No se ha subido ninguna imagen' });
      }

      const filePath = req.file.path;
      const fileName = path.basename(filePath);
      const fileExt = path.extname(req.file.originalname).toLowerCase();
      const validExts = ['.png', '.jpg', '.jpeg', '.gif'];

      if (!validExts.includes(fileExt)) {
        await fs.unlink(filePath);
        return res.status(400).send({
          message: 'Extensión no válida. Solo se permiten: png, jpg, jpeg, gif'
        });
      }

      const autoActualizado = await Auto.findByIdAndUpdate(
        id,
        { imagen: fileName },
        { new: true }
      );

      if (!autoActualizado) {
        await fs.unlink(filePath);
        return res.status(404).send({ message: 'El auto no existe, imagen descartada' });
      }

      return res.status(200).send({ auto: autoActualizado });
    } catch (error) {
      if (req.file && req.file.path) {
        await fs.unlink(req.file.path).catch(() => {});
      }
      if (error.name === 'CastError') {
        return res.status(404).send({ message: 'ID de auto no válido' });
      }
      return res.status(500).send({ message: 'Error al subir la imagen', error: error.message });
    }
  },

  // 8. GET /get-imagen/:imagen
  getImagen: async (req, res) => {
    try {
      const safeFile = path.basename(req.params.imagen);
      const pathFile = path.resolve('./uploads', safeFile);

      await fs.access(pathFile);
      return res.sendFile(pathFile);
    } catch (error) {
      return res.status(404).send({ message: 'No existe la imagen' });
    }
  }
};

module.exports = controller;
