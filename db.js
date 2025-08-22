const mariadb = require('mariadb');
require('dotenv').config();

const pool = mariadb.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306,
  connectionLimit: 5
});

pool.getConnection()
  .then(conn => {
    console.log('Conexión a bd exitosa');
    conn.release();
  })
  .catch(err => {
    console.error('Error al conectar a bd:', err);
  });

module.exports = pool;
