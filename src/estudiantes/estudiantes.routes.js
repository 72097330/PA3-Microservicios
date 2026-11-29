
const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Obtener todos los estudiantes
router.get('/', (req, res) => {
    db.query('SELECT * FROM estudiantes', (error, resultados) => {
        if (error) return res.status(500).json({ error: error.message });
        res.json(resultados);
    });
});

// Obtener un estudiante por ID
router.get('/:id', (req, res) => {
    db.query(
        'SELECT * FROM estudiantes WHERE id = ?',
        [req.params.id],
        (error, resultados) => {
            if (error) return res.status(500).json({ error: error.message });
            if (resultados.length === 0) {
                return res.status(404).json({ mensaje: 'Estudiante no encontrado' });
            }
            res.json(resultados[0]);
        }
    );
});

// Registrar un estudiante
router.post('/', (req, res) => {
    const { codigo, nombres, apellidos, correo, carrera } = req.body;

    db.query(
        'INSERT INTO estudiantes (codigo, nombres, apellidos, correo, carrera) VALUES (?, ?, ?, ?, ?)',
        [codigo, nombres, apellidos, correo, carrera],
        (error, resultado) => {
            if (error) return res.status(500).json({ error: error.message });
            res.status(201).json({
                mensaje: 'Estudiante registrado',
                id: resultado.insertId
            });
        }
    );
});

// Actualizar un estudiante
router.put('/:id', (req, res) => {
    const { codigo, nombres, apellidos, correo, carrera } = req.body;

    db.query(
        'UPDATE estudiantes SET codigo=?, nombres=?, apellidos=?, correo=?, carrera=? WHERE id=?',
        [codigo, nombres, apellidos, correo, carrera, req.params.id],
        (error, resultado) => {
            if (error) return res.status(500).json({ error: error.message });
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensaje: 'Estudiante no encontrado' });
            }
            res.json({ mensaje: 'Estudiante actualizado' });
        }
    );
});

// Eliminar un estudiante
router.delete('/:id', (req, res) => {
    db.query(
        'DELETE FROM estudiantes WHERE id=?',
        [req.params.id],
        (error, resultado) => {
            if (error) return res.status(500).json({ error: error.message });
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensaje: 'Estudiante no encontrado' });
            }
            res.json({ mensaje: 'Estudiante eliminado' });
        }
    );
});

module.exports = router;
