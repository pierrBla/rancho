const db = require("../config/db");
const uploadImage = require("../utils/cloud_storage");

const entregar = async (req, res) => {
  try {
    console.log("FILE 👉", req.file); // 👈 AQUÍ
    console.log("BODY 👉", req.body); // 👈 EXTRA (útil)
    const { persona_id, rancho_id, fecha } = req.body;

    let imageUrl = "";

    if (req.file) {
      const pathImage = `entregas/${Date.now()}.png`;
      imageUrl = await uploadImage(req.file, pathImage, null);
    }

    const stock = await db.query(
      "SELECT disponibles FROM ranchos WHERE id = $1",
      [rancho_id],
    );

    if (stock.rows[0].disponibles <= 0) {
      return res.json({ success: false, message: "Sin stock" });
    }

    await db.query(
      `INSERT INTO entregas (persona_id, fecha, foto, rancho_id)
       VALUES ($1, $2, $3, $4)`,
      [persona_id, fecha, imageUrl, rancho_id],
    );

    await db.query(
      `UPDATE ranchos SET disponibles = disponibles - 1 WHERE id = $1`,
      [rancho_id],
    );

    res.json({ success: true });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false });
  }
};

module.exports = { entregar };

const getAll = async (req, res) => {
  try {
    const data = await db.query(`
      SELECT e.*, p.nombre
      FROM entregas e
      JOIN personas p ON p.id = e.persona_id
      ORDER BY e.id DESC
    `);

    res.json({
      success: true,
      data: data.rows,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error en servidor",
    });
  }
};

module.exports = { entregar, getAll };
