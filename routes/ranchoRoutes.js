const express = require("express");
const router = express.Router();
const ranchoController = require("../controllers/ranchoController");

router.post("/create", ranchoController.create);
router.get("/all", ranchoController.getAll);

module.exports = router;
