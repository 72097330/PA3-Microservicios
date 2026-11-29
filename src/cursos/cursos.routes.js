
const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Obtener todos los cursos
router.get('/', (req, res) => {
    db.query('SELECT * FROM cursos', (error, resultados) => {
        if (error) return res.status(500).json({ error: error.message });
        res.json(resultados);
    });
});

// Obtener un curso por ID
router.get('/:id', (req, res) => {
    db.query(
        'SELECT * FROM cursos WHERE id = ?',
        [req.params.id],
        (error, resultados) => {
            if (error) return res.status(500).json({ error: error.message });
            if (resultados.length === 0) {
                return res.status(404).json({ mensaje: 'Curso no encontrado' });
            }
            res.json(resultados[0]);
        }
    );
});

// Registrar un curso
router.post('/', (req, res) => {
    const { codigo, nombre, creditos, docente } = req.body;

    db.query(
        'INSERT INTO cursos (codigo, nombre, creditos, docente) VALUES (?, ?, ?, ?)',
        [codigo, nombre, creditos, docente],
        (error, resultado) => {
            if (error) return res.status(500).json({ error: error.message });
            res.status(201).json({
                mensaje: 'Curso registrado',
                id: resultado.insertId
            });
        }
    );
});

// Actualizar un curso
router.put('/:id', (req, res) => {
    const { codigo, nombre, creditos, docente } = req.body;

    db.query(
        'UPDATE cursos SET codigo=?, nombre=?, creditos=?, docente=? WHERE id=?',
        [codigo, nombre, creditos, docente, req.params.id],
        (error, resultado) => {
            if (error) return res.status(500).json({ error: error.message });
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensaje: 'Curso no encontrado' });
            }
            res.json({ mensaje: 'Curso actualizado' });
        }
    );
});

// Eliminar un curso
router.delete('/:id', (req, res) => {
    db.query(
        'DELETE FROM cursos WHERE id=?',
        [req.params.id],
        (error, resultado) => {
            if (error) return res.status(500).json({ error: error.message });
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensaje: 'Curso no encontrado' });
            }
            res.json({ mensaje: 'Curso eliminado' });
        }
    );
});

module.exports = router;
