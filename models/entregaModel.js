const db = require("../config/db");

const Entrega = {};

// Crear entrega
Entrega.create = async (entrega) => {
  const sql = `
    INSERT INTO entregas (persona_id, fecha, foto)
    VALUES ($1, $2, $3)
    RETURNING *
  `;
  const values = [entrega.persona_id, entrega.fecha, entrega.foto];

  return db.query(sql, values);
};

// Obtener historial
Entrega.getAll = async () => {
  const sql = `
    SELECT e.*, p.nombre, p.dni
    FROM entregas e
    JOIN personas p ON p.id = e.persona_id
    ORDER BY e.id DESC
  `;
  return db.query(sql);
};

module.exports = Entrega;
