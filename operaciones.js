const fs = require("fs");

const leerArchivo = () => {
  try {
    const data = fs.readFileSync("citas.json", "utf8");
    return data ? JSON.parse(data) : [];
  } catch (error) {
    return [];
  }
};

const registrar = (nombre, edad, animal, color, enfermedad) => {
  const cita = {
    nombre,
    edad,
    animal,
    color,
    enfermedad,
  };

  const citas = leerArchivo();
  citas.push(cita);

  fs.writeFileSync("citas.json", JSON.stringify(citas, null, 2));

  console.log("Cita registrada con éxito");
};

const leer = () => {
  const citas = leerArchivo();
  console.log(citas);
};

module.exports = { registrar, leer };