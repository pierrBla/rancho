const express = require("express");
const router = express.Router();
const entregaController = require("../controllers/entregaController");
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });

router.get("/all", entregaController.getAll);

// 🔥 AQUÍ ESTÁ LA CLAVE
router.post(
  "/create",
  upload.single("foto"), // 👈 IMPORTANTE
  entregaController.entregar,
);

module.exports = router;
