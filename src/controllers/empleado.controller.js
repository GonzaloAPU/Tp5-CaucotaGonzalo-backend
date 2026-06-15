const Empleado = require('../models/empleado.model');

const empleadoCtrl = {};

empleadoCtrl.crearEmpleado = async (req, res) => {
    try {
        await Empleado.create(req.body);
        res.json({ status: '1', msg: 'Empleado creado exitosamente' });
    } catch (error) {
        console.error('Error al crear el empleado:', error);
        res.status(400).json({ status: '0', msg: 'Error al crear el empleado' });
    }
};

empleadoCtrl.getEmpleados = async (req, res) => {
    try {
        const empleados = await Empleado.findAll();
        res.json(empleados);
    } catch (error) {
        console.error('Error al obtener los empleados:', error);
        res.status(500).json({ error: 'Error al obtener los empleados' });
    }
};

empleadoCtrl.getEmpleado = async (req, res) => {
    try {
        const empleado = await Empleado.findByPk(req.params.id);
        if (!empleado) {
            return res.status(404).json({ status: '0', msg: 'Empleado no encontrado' });
        }
        res.json(empleado);
    } catch (error) {
        console.error('Error al obtener el empleado:', error);
        res.status(500).json({ status: '0', msg: 'Error al obtener el empleado' });
    }
};

module.exports = empleadoCtrl;