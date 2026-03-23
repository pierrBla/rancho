const db = require("../config/db");

const Persona = {};

// Crear persona
Persona.create = async (persona) => {
  const sql = `
    INSERT INTO personas (dni, nombre)
    VALUES ($1, $2)
    RETURNING *
  `;
  const values = [persona.dni, persona.nombre];

  return db.query(sql, values);
};

// Obtener todas las personas
Persona.getAll = async () => {
  const sql = `SELECT * FROM personas ORDER BY id DESC`;
  return db.query(sql);
};

// Buscar por DNI
Persona.findByDni = async (dni) => {
  const sql = `SELECT * FROM personas WHERE dni = $1`;
  return db.query(sql, [dni]);
};

module.exports = Persona;
