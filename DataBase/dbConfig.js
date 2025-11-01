const mysql = require('mysql2/promise');

// Create a MySQL connection pool
const dbConnection = mysql.createPool({
    host: 'localhost',
    user: 'root',        // replace with your MySQL username
    password: '',        // replace with your MySQL password
    database: 'evangadi_forum'
});

module.exports = dbConnection;
