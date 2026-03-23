const db = require("../config/db");

const Rancho = {};

// Crear rancho
Rancho.create = async (rancho) => {
  const sql = `
    INSERT INTO ranchos (fecha, cantidad, disponibles)
    VALUES ($1, $2 ,$3)
    RETURNING *
  `;
  const values = [rancho.fecha, rancho.cantidad, rancho.cantidad];

  return db.query(sql, values);
};

// Obtener todos
Rancho.getAll = async () => {
  const sql = `SELECT * FROM ranchos ORDER BY fecha DESC`;
  return db.query(sql);
};

module.exports = Rancho;
