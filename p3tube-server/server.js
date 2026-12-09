
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    app: "P3TUBE",
    status: "Servidor funcionando correctamente"
  });
});

app.get("/api/status", (req, res) => {
  res.json({
    online: true,
    message: "P3TUBE está conectado"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`P3TUBE funcionando en puerto ${PORT}`);
});
