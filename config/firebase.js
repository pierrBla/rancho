const admin = require("firebase-admin");
const serviceAccount = require("../serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  storageBucket: "rancho-linea.appspot.com", // 🔥 CAMBIA ESTO
});

const bucket = admin.storage().bucket();

module.exports = bucket;
