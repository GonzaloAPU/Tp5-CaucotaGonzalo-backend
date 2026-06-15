const transaccionController = require('../controllers/transaccion.controller');
const express = require('express');
const router = express.Router();

router.get('/', transaccionController.getTransacciones);
router.get('/:id', transaccionController.getTransaccion);
router.get('/email/:emailCliente', transaccionController.getTransaccionesByEmail);
router.get('/idiomas/:idiomaOrigen/:idiomaDestino', transaccionController.getTransaccionesByIdioma);
router.post('/', transaccionController.createTransaccion);

module.exports = router;