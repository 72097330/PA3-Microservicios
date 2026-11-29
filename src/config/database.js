const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'M0nt4n3$',
    database: 'universidad_xyz'
});

connection.connect((error) => {
    if (error) {
        console.error('Error al conectar con MySQL:', error.message);
        return;
    }

    console.log('Conexión exitosa con MySQL');
});

module.exports = connection;