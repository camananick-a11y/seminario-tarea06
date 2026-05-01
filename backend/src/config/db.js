// Configuración del pool de conexiones a MySQL
const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host:               process.env.DB_HOST     || 'localhost',
  user:               process.env.DB_USER     || 'root',
  password:           process.env.DB_PASSWORD || '',
  database:           process.env.DB_NAME     || 'ventas_db',
  port:               process.env.DB_PORT     || 3306,
  waitForConnections: true,
  connectionLimit:    10,
  queueLimit:         0,
});

// Verificar conexión al iniciar el servidor
pool.getConnection()
  .then(conn => {
    console.log('Conexion a MySQL establecida correctamente');
    conn.release();
  })
  .catch(err => {
    console.error('Error al conectar con MySQL:', err.message);
    process.exit(1);
  });

module.exports = pool;
