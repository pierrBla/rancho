/*const { Pool } = require("pg");

const pool = new Pool({
  host: "127.0.0.1",
  user: "postgres",
  password: "admin",
  database: "rancho_frio",
  port: 5432,
});

pool
  .connect()
  .then(() => console.log("Conectado a PostgreSQL"))
  .catch((err) => console.log("Error de conexión", err));

module.exports = pool;
*/
const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

module.exports = pool;
