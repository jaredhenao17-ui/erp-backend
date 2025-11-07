const express = require("express");
const { Sequelize } = require("sequelize");
require("dotenv").config();

const app = express();
app.use(express.json());

// Conectar a PostgreSQL
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: "postgres",
    logging: false
  }
);

// Test de conexión
sequelize.authenticate()
  .then(() => console.log("Conexión a la DB exitosa"))
  .catch(err => console.error("Error al conectar a la DB:", err));

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("Backend del ERP funcionando!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
