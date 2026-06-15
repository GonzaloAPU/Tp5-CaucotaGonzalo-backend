const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
var app = express();

app.use(express.json());
app.use(cors({origin: 'http://localhost:4200'}));
//cargar las rutas de las tablas
app.use('/api/socio', require('./src/routes/socio.route'));
app.use('/api/transaccion', require('./src/routes/transaccion.route'));
app.use('/api/empleado', require('./src/routes/empleado.route'));
app.use('/api/publicacion', require('./src/routes/publicacion.route'));



//setting
app.set('port', process.env.PORT || 3000);

sequelize.sync({force: false}).then(() => {
console.log('Base de datos sincronizada');
app.listen(app.get('port'), () => {
    console.log('Servidor corriendo en el puerto', app.get('port'));
});
}).catch((error) => {
console.error('Error al sincronizar la base de datos:', error);
});