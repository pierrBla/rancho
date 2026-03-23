const express = require("express");
const app = express();
const cors = require("cors");
const multer = require("multer");
const admin = require("firebase-admin");

//const serviceAccount = require("./serviceAccountKey.json");
const serviceAccount = JSON.parse(process.env.FIREBASE_CONFIG);

/*
 *INICIALIZAR FIREBASE ADMIN
 */
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

/*
 *RUTAS
 */
const ranchoRoutes = require("./routes/ranchoRoutes");
const personaRoutes = require("./routes/personaRoutes");
const entregaRoutes = require("./routes/entregaRoutes");

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use("/api/ranchos", ranchoRoutes);
app.use("/api/personas", personaRoutes);
app.use("/api/entregas", entregaRoutes);
// Servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
