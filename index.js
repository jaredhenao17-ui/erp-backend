import express from "express";
import sequelize from "./database.js"; // Esto es el archivo donde pusiste la conexión

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Servidor corriendo!");
});

app.listen(PORT, async () => {
  try {
    await sequelize.authenticate(); // Aquí probamos la conexión
    console.log("Conexión a la DB exitosa 😎");
  } catch (err) {
    console.error("No se pudo conectar a la DB:", err);
  }
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

