const express = require('express');
const router = express.Router();

const pacientes = [
    { 
        nombre: "Mariana Cortes", 
        edad: 20,
        documento: "10905030",
        triaje: "Naranja - Triage 2", 
        gravedad: "MUY URGENTE",
        sintoma: "Dificultad respiratoria",
        antecedentes: "Asma crónica",
        atendidoPor: "Dra. Eliana Gómez",
        box: "Box de Urgencias 3"
    },
    { 
        nombre: "Carlos Ruiz", 
        edad: 28,
        documento: "10203040",
        triaje: "Rojo - Triage 1", 
        gravedad: "EMERGENCIA VITAL",
        sintoma: "Dolor de Pecho Persistente",
        antecedentes: "Hipertensión",
        atendidoPor: "Dr. Julián Castro",
        box: "Reanimación Inmediata"
    },
    {
        nombre: "Isabela Martinez",
        edad: 18,
        documento:"1085963215",
        triaje:"Amarillo -triaje 3",
        gravedad: "Poco Urgente",
        sintoma: "Migraña",
        antecedentes: "Ninguno",
        atendidoPor: "Dra. Eliana Gómez",
        box: "Box de Urgencias 1"
    }
];

router.post('/buscar', (req, res) => {
    const { nombre, rol } = req.body;
    const autorizados = ['doctor', 'enfermera', 'doctora', 'médico', 'médica'];

    if (!rol || !autorizados.includes(rol.toLowerCase())) {
        return res.json({ ok: false, mensaje: "⛔ Acceso Denegado: Solo personal médico." });
    }

    // Buscador mejorado (limpia espacios y quita mayúsculas)
    const busqueda = nombre.trim().toLowerCase();
    const resultado = pacientes.filter(p => 
        p.nombre.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(busqueda)
    );

    if (resultado.length > 0) {
        res.json({ ok: true, datos: resultado });
    } else {
        res.json({ ok: false, mensaje: "Paciente no encontrado." });
    }
});
// ruta post dar de alta
router.post('/alta', (req, res) => {
    const { nombre, motivo } = req.body;
    
    console.log(`Generando alta para: ${nombre}`);
    
    res.json({ 
        ok: true, 
        mensaje: `Paciente ${nombre} dado de alta con éxito por ${motivo}.` 
    });
});
module.exports = router;