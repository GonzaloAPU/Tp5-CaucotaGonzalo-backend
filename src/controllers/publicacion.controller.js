const {Op} = require('sequelize');
const Publicacion = require('../models/publicacion.model');
const Empleado = require('../models/empleado.model');
const publicacionCtrl = {}

publicacionCtrl.getPublicaciones = async (req, res) => {
    try {
        const publicacion = await Publicacion.findAll({
                include: ['empleado']
        });
        res.json(publicacion);
    } catch (error) {
        console.error('Error al obtener las publicaciones:', error);
        res.status(500).json({ error: 'Error al obtener las publicaciones' });
    }
}

publicacionCtrl.createPublicacion = async (req, res) => {
    try {
        await Publicacion.create(req.body);
        res.json({ status: '1', msg: 'Publicación creada exitosamente' });
    } catch (error) {
        console.error('Error al crear la publicación:', error);
        res.status(400).json({ status: '0', msg: 'Error al crear la publicación' });
    }
}

publicacionCtrl.deletePublicacion = async (req, res) => {
    try {
        const publicacion = await Publicacion.findByPk(req.params.id);
        if (!publicacion) {
            return res.status(404).json({ status: '0', msg: 'Publicación no encontrada' });
        }
        await publicacion.destroy();
        res.json({ status: '1', msg: 'Publicación eliminada exitosamente' });
    } catch (error) {
        console.error('Error al eliminar la publicación:', error);
        res.status(500).json({ status: '0', msg: 'Error al eliminar la publicación' });
    }
}

publicacionCtrl.editPublicacion = async (req, res) => {
    try {
        const publicacion = await Publicacion.findByPk(req.params.id);
        if (!publicacion) {
            return res.status(404).json({ status: '0', msg: 'Publicación no encontrada' });
        }
        await publicacion.update(req.body);
        res.json({ status: '1', msg: 'Publicación actualizada exitosamente' });
    } catch (error) {
        console.error('Error al actualizar la publicación:', error);
        res.status(500).json({ status: '0', msg: 'Error al actualizar la publicación' });
    }
}

publicacionCtrl.buscarPublicaciones = async (req, res) => {
    try {
        const { titulo, vigente } = req.query;

        if (titulo === undefined || vigente === undefined) {
            return res.status(400).json({
                status: '0',
                msg: 'Debe proporcionar título y vigente'
            });
        }

        if (vigente !== 'true' && vigente !== 'false') {
            return res.status(400).json({
                status: '0',
                msg: 'El parámetro vigente debe ser true o false'
            });
        }

        const publicaciones = await Publicacion.findAll({
            where: {
                titulo: {
                    [Op.iLike]: `%${titulo}%`
                },
                vigente: vigente === 'true'
            },
            include: {
                model: Empleado,
                as: 'empleado'
            }
        });

        if (publicaciones.length === 0) {
            return res.status(404).json({
                status: '0',
                msg: 'No se encontraron publicaciones'
            });
        }

        return res.status(200).json({
            status: '1',
            cantidad: publicaciones.length,
            publicaciones
        });

    } catch (error) {
        console.error('Error al buscar publicaciones:', error);

        return res.status(500).json({
            status: '0',
            msg: 'Error al buscar publicaciones'
        });
    }
};

module.exports = publicacionCtrl;