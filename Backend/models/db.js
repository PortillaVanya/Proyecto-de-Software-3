const mysql = require('mysql2');
require('dotenv').config();

const db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'tienda_online'
});

db.connect((err) => {
    if (err) {
        console.error(' Error al conectar a MySQL:', err);
        console.error(' Verifica que el servicio MySQL esté activo y las credenciales sean correctas.');
        return;
    }
    console.log('Conectado a la base de datos MySQL');
});

module.exports = db;
