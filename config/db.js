require('dotenv').config();

const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

async function testConnection() {
    try {
        const connection = await pool.getConnection();

        console.log('MariaDB Verbindung erfolgreich');

        connection.release();
    } catch (error) {
        console.error('Fehler bei der Datenbankverbindung:');
        console.error(error.message);
    }
}

testConnection();

module.exports = pool;