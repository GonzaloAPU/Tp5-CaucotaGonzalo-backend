const {Sequelize} = require('sequelize');

const sequelize = new Sequelize('backenddb', 'postgres', 'admin123', {
    host: 'localhost',
    dialect: 'postgres',
    logging: false, // Desactiva los logs de Sequelize
});

sequelize.authenticate()
.then(() => {
        console.log('Conexión a la base de datos establecida exitosamente.');
    })
.catch((error) => {
        console.error('Error al conectar a la base de datos:', error);
    });

module.exports = sequelize;