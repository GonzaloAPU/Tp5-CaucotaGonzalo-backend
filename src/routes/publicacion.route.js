const express = require('express');
const publicacionCtrl = require('../controllers/publicacion.controller');

const router = express.Router();

// Recuperar publicaciones mediante búsqueda combinada
// Ejemplo: /api/publicaciones/buscar?titulo=curso&vigente=true
router.get('/buscar', publicacionCtrl.buscarPublicaciones);

// Recuperar todas las publicaciones
router.get('/', publicacionCtrl.getPublicaciones);

// Crear una publicación
router.post('/', publicacionCtrl.createPublicacion);

// Modificar una publicación por ID
router.put('/:id', publicacionCtrl.editPublicacion);

// Eliminar una publicación por ID
router.delete('/:id', publicacionCtrl.deletePublicacion);

module.exports = router;