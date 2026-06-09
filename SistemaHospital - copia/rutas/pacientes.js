const express = require('express');
const router = express.Router();
const conexion = require('../database');

//LISTAR PACIENTES 
router.get('/listar', (req, res) => {
    const sql = `
        SELECT p.*, u.Nombre AS Nombre_Doctor 
        FROM pacientes p 
        LEFT JOIN usuarios u ON p.Atendido_Por = u.Id_Empleado
    `;
    conexion.query(sql, (err, resultados) => {
        if (err) {
            console.error(err);
            return res.json({ ok: false, mensaje: "Error al listar pacientes" });
        }
        res.json({ ok: true, pacientes: resultados });
    });
});

//INSERTAR O ACTUALIZAR PACIENTE
router.post('/insertar', (req, res) => {
    const { id, nombre, sintomas, urgencia, procedimiento, familiar, telefono } = req.body;

    if (!nombre || !sintomas || !urgencia) {
        return res.json({ ok: false, mensaje: "Nombre, síntomas y urgencia son obligatorios." });
    }

    if (id) {
        const sql = `UPDATE pacientes SET Nombre = ?, Sintomas = ?, Urgencia = ?, Procedimiento = ?, Contacto_Familiar = ?, Telefono_Familiar = ? WHERE Id_Paciente = ?`;
        conexion.query(sql, [nombre, sintomas, urgencia, procedimiento, familiar, telefono, parseInt(id, 10)], (err, resultado) => {
            if (err) {
                console.error(err);
                return res.json({ ok: false, mensaje: "Error al actualizar el paciente" });
            }
            res.json({ ok: true, mensaje: `🔄 Información del paciente ${nombre} actualizada.` });
        });
    } else {
        const sql = `INSERT INTO pacientes (Nombre, Sintomas, Urgencia, Procedimiento, Contacto_Familiar, Telefono_Familiar) VALUES (?, ?, ?, ?, ?, ?)`;
        conexion.query(sql, [nombre, sintomas, urgencia, procedimiento || "Ninguno", familiar || "N/A", telefono || "N/A"], (err, resultado) => {
            if (err) {
                console.error(err);
                return res.json({ ok: false, mensaje: "Error al guardar el paciente en MySQL" });
            }
            res.json({ ok: true, mensaje: `🏥 Paciente ${nombre} registrado correctamente.` });
        });
    }
});

// ASIGNAR DOCTOR A PACIENTES
router.post('/asignar', (req, res) => {
    const { idPaciente, idEmpleado } = req.body;

    if (!idPaciente || !idEmpleado) {
        return res.json({ ok: false, mensaje: "Faltan datos para realizar la asignación." });
    }

    const sql = 'UPDATE pacientes SET Atendido_Por = ? WHERE Id_Paciente = ?';
    conexion.query(sql, [parseInt(idEmpleado, 10), parseInt(idPaciente, 10)], (err, resultado) => {
        if (err) {
            console.error(err);
            return res.json({ ok: false, mensaje: "Error al asignar el doctor en la base de datos." });
        }
        res.json({ ok: true, mensaje: "🩺 Paciente asignado al doctor correctamente." });
    });
});

//DAR DE ALTA
router.post('/alta', (req, res) => {
    const { id } = req.body;
    if (!id) return res.json({ ok: false, mensaje: "Se requiere el ID del paciente." });

    const sql = 'DELETE FROM pacientes WHERE Id_Paciente = ?';
    conexion.query(sql, [parseInt(id, 10)], (err, resultado) => {
        if (err) {
            console.error(err);
            return res.json({ ok: false, mensaje: "Error al dar de alta al paciente." });
        }
        res.json({ ok: true, mensaje: "🏥 El paciente ha sido dado de alta con éxito." });
    });
});

module.exports = router;