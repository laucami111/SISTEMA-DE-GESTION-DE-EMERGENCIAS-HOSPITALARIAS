const express = require('express');
const cors = require('cors');
const { exec } = require('child_process');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

//Rutas de Historias
const historiasRouter = require('./rutas/retiro');
app.use('/historias', historiasRouter);

//Rutas de Usuarios
const usuariosRouter = require('./rutas/usuarios');
app.use('/usuarios', usuariosRouter);

//Rutas de Pacientes 
const pacientesRouter = require('./rutas/pacientes');
app.use('/pacientes', pacientesRouter);

app.get('/', (req, res) => {
    res.send("Servidor Hospital San Camila - Activo");
});

app.listen(PORT, () => {
    const urlInterfaz = "http://localhost/InterfazHospital/index.html";

    console.log("==================================================");
    console.log("🏥 SISTEMA HOSPITALARIO - URGENCIAS");
    console.log(`🔌 Servidor corriendo con éxito en el puerto: ${PORT}`);
    console.log("==================================================");

    // Abre automáticamente tu interfaz en Google Chrome
    exec(`start chrome ${urlInterfaz}`, (err) => {
        if (err) exec(`start ${urlInterfaz}`);
    });
});