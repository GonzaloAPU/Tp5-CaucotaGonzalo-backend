const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');
const Empleado = require('./empleado.model');

const Publicacion = sequelize.define('publicacion', {
    titulo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    contenido: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    imagenAsociada: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    fechaPublicacion: {
        type: DataTypes.STRING,
        allowNull: false
    },
    vigente: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    }
}, {
    tableName: 'publicaciones',
    timestamps: true,
});

Publicacion.belongsTo(Empleado, {
    foreignKey: {
        name: 'empleadoId',
        allowNull: false,
        unique: true
    },
    as: 'empleado',
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE'
});


module.exports = Publicacion;