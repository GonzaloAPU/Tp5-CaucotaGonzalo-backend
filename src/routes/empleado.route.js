const express = require('express');
const empleadoCtrl = require('../controllers/empleado.controller');

const router = express.Router();

// Recuperar todos los empleados
router.get('/', empleadoCtrl.getEmpleados);

// Recuperar un empleado por ID
router.get('/:id', empleadoCtrl.getEmpleado);

// Crear un nuevo empleado
router.post('/', empleadoCtrl.crearEmpleado);

module.exports = router;