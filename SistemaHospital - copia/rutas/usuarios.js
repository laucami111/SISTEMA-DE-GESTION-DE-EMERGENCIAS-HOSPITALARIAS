const express = require('express');
const router = express.Router();
const conexion = require('../database');

//LISTAR PERSONAL
router.get('/listar', (req, res) => {
    const sql = 'SELECT Id_Empleado, Nombre, Rol, Especialidad FROM usuarios';
    conexion.query(sql, (err, resultados) => {
        if (err) {
            console.error(err);
            return res.json({ ok: false, mensaje: "Error al consultar la base de datos." });
        }
        res.json({ ok: true, usuarios: resultados });
    });
});

//INSERTAR O ACTUALIZAR
router.post('/insertar', (req, res) => {
    const { id, nombre, rol, specialty } = req.body;

    if (!id || !nombre || !rol) {
        return res.json({ ok: false, mensaje: "Faltan datos obligatorios (ID, Nombre o Rol)." });
    }

    const idEmpleadoInt = parseInt(id, 10);
    const especialidadTexto = specialty || "General";

    // insertar
    const sql = `INSERT INTO usuarios (Id_Empleado, Nombre, Rol, Especialidad) 
                 VALUES (?, ?, ?, ?) 
                 ON DUPLICATE KEY UPDATE Nombre = ?, Rol = ?, Especialidad = ?`;
    
    conexion.query(sql, [idEmpleadoInt, nombre, rol, especialidadTexto, nombre, rol, especialidadTexto], (err, resultado) => {
        if (err) {
            console.error(err);
            return res.json({ ok: false, mensaje: "Error al procesar en la base de datos." });
        }
        res.json({ ok: true, mensaje: "👤 Personal guardado/actualizado con éxito en MySQL." });
    });
});

//BORRAR PERSONAL POR ID
router.post('/borrar', (req, res) => {
    const { id } = req.body;
    if (!id) return res.json({ ok: false, mensaje: "Se requiere el ID." });

    const sql = 'DELETE FROM usuarios WHERE Id_Empleado = ?';
    conexion.query(sql, [parseInt(id, 10)], (err, resultado) => {
        if (err) {
            console.error(err);
            return res.json({ ok: false, mensaje: "Error al eliminar de la base de datos." });
        }
        res.json({ ok: true, mensaje: "🗑️ Personal dado de baja correctamente." });
    });
});

module.exports = router;