const Rancho = require("../models/ranchoModel");

const ranchoController = {};

// Crear rancho
ranchoController.create = async (req, res) => {
  try {
    const data = await Rancho.create(req.body);
    res.json({
      success: true,
      data: data.rows[0],
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error al crear rancho",
    });
  }
};

// Obtener todos
ranchoController.getAll = async (req, res) => {
  try {
    const data = await Rancho.getAll();
    res.json({
      success: true,
      data: data.rows,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al obtener ranchos",
    });
  }
};

module.exports = ranchoController;
