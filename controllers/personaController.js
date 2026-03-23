const Persona = require("../models/personaModel");

const personaController = {};

// Crear persona
personaController.create = async (req, res) => {
  try {
    const { dni, nombre } = req.body;

    // Validar si ya existe
    const existing = await Persona.findByDni(dni);

    if (existing.rows.length > 0) {
      return res.status(400).json({
        success: false,
        message: "La persona ya existe",
      });
    }

    const data = await Persona.create({ dni, nombre });

    res.json({
      success: true,
      data: data.rows[0],
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error al crear persona",
    });
  }
};

// Listar personas
personaController.getAll = async (req, res) => {
  try {
    const data = await Persona.getAll();

    res.json({
      success: true,
      data: data.rows,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al obtener personas",
    });
  }
};

personaController.findByDni = async (req, res) => {
  try {
    const dni = req.params.dni;

    const data = await Persona.findByDni(dni);

    if (data.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Persona no encontrada",
      });
    }

    res.json({
      success: true,
      data: data.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al buscar persona",
    });
  }
};

module.exports = personaController;
