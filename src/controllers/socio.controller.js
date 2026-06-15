const Socio = require('../models/socios.models');

const socioCtrl = {};

socioCtrl.getSocios = async (req, res) => {
    try {
        const socios = await Socio.findAll();
        res.json(socios);
    } catch (error) {
        console.error('Error al obtener los socios:', error);
        res.status(500).json({ error: 'Error al obtener los socios' });
    }
};

socioCtrl.createSocio = async (req, res) => {
    try {
        await Socio.create(req.body);
        res.json({ status: '1', msg: 'Socio creado exitosamente' });
    } catch (error) {
        console.error('Error al crear el socio:', error);
        res.status(400).json({ status: '0', msg: 'Error al crear el socio' });
    }
};

//obtener un socio por id
socioCtrl.getSocio = async (req, res) => {
    try {
        const socio = await Socio.findByPk(req.params.id);
        if (!socio) {
            return res.status(404).json({ status: '0', msg: 'Socio no encontrado' });
        }
        res.json(socio);
    } catch (error) {
        console.error('Error al obtener el socio:', error);
        res.status(500).json({ status: '0', msg: 'Error al obtener el socio' });
    }
};

//Editar un socio por id
socioCtrl.editSocio = async (req, res) => {
    try {
        await Socio.update(req.body, {
            where: { id: req.params.id }
        });
        res.json({ status: '1', msg: 'Socio actualizado exitosamente' });
    } catch (error) {
        console.error('Error al actualizar el socio:', error);
        res.status(400).json({ status: '0', msg: 'Error al actualizar el socio' });
    }
};

//Eliminar un socio por id
socioCtrl.deleteSocio = async (req, res) => {
    try {
        await Socio.destroy({
            where: { id: req.params.id }
        });
        res.json({ status: '1', msg: 'Socio eliminado exitosamente' });
    } catch (error) {
        console.error('Error al eliminar el socio:', error);
        res.status(400).json({ status: '0', msg: 'Error al eliminar el socio' });
    }
};

//Buscar socios activos
socioCtrl.getSociosActivos = async (req, res) => {
    try {
        const sociosActivos = await Socio.findAll({
            where: { activo: true }
        });
        //res.json({ status: '1', msg: 'Socios activos obtenidos exitosamente' });
        res.json(sociosActivos);
    } catch (error) {
        console.error('Error al obtener los socios activos:', error);
        res.status(500).json({ status: '0', msg: 'Error al obtener los socios activos' });
    }
};
module.exports = socioCtrl;