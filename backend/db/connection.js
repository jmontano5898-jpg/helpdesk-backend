const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  ssl: {
    rejectUnauthorized: false,
  },
});

pool.connect((error, client, release) => {
  if (error) {
    console.error("Error al conectar con PostgreSQL:", error.message);
    return;
  }

  console.log("Conectado a PostgreSQL correctamente");
  release();
});

module.exports = pool;