const express = require("express");
const router = express.Router();
const personaController = require("../controllers/personaController");

router.post("/create", personaController.create);
router.get("/all", personaController.getAll);
router.get("/:dni", personaController.findByDni);
module.exports = router;
