const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",        // your MySQL username
  password: "rajashree@30",        // your MySQL password
  database: "analytics_db",
  connectionLimit: 10
});

module.exports = pool.promise();
