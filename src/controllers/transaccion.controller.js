const Transaccion = require('../models/transaccion.models');

const transaccionCtrl = {}

transaccionCtrl.getTransacciones = async (req, res) => {
    try {
        const transaccion = await Transaccion.findAll();
        res.json(transaccion);
    } catch (error) {
        console.error('Error al obtener las transacciones:', error);
        res.status(500).json({ error: 'Error al obtener las transacciones' });
    }
};

transaccionCtrl.createTransaccion = async (req, res) => {
    try {
        await Transaccion.create(req.body);
        res.json({ status: '1', msg: 'Transacción creada exitosamente' });
    } catch (error) {
        console.error('Error al crear la transacción:', error);
        res.status(400).json({ status: '0', msg: 'Error al crear la transacción' });
    }
};

transaccionCtrl.getTransaccion = async (req, res) => {
    try {
        const transaccion = await Transaccion.findByPk(req.params.id);
        if (!transaccion) {
            return res.status(404).json({ status: '0', msg: 'Transacción no encontrada' });
        }
        res.json(transaccion);
    } catch (error) {
        console.error('Error al obtener la transacción:', error);
        res.status(500).json({ status: '0', msg: 'Error al obtener la transacción' });
    }
};

transaccionCtrl.getTransaccionesByEmail = async (req, res) => {
    try {
        const transacciones = await Transaccion.findAll({
            where: { emailCliente: req.params.emailCliente }
        });
        if (transacciones.length === 0) {
            return res.status(404).json({ status: '0', msg: 'No se encontraron transacciones para el email proporcionado' });
        }
        res.json(transacciones);
    } catch (error) {
        console.error('Error al obtener las transacciones por email:', error);
        res.status(500).json({ status: '0', msg: 'Error al obtener las transacciones por email' });
    }
};

transaccionCtrl.getTransaccionesByIdioma = async (req, res) => {
    try {
        const transacciones = await Transaccion.findAll({
            where: { idiomaOrigen: req.params.idiomaOrigen, idiomaDestino: req.params.idiomaDestino}
        });
        if (transacciones.length === 0) {
            return res.status(404).json({ status: '0', msg: 'No se encontraron transacciones para los idiomas proporcionados' });
        }
        res.json(transacciones);
    } catch (error) {
        console.error('Error al obtener las transacciones por idioma:', error);
        res.status(500).json({ status: '0', msg: 'Error al obtener las transacciones por idioma' });
    }
};


module.exports = transaccionCtrl;