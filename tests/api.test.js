const request = require('supertest');

const estudiantesApp = require('../src/estudiantes/server');
const cursosApp = require('../src/cursos/server');

const db = require('../src/config/database');

describe('Microservicio de estudiantes', () => {
    let estudianteId;

    const estudiante = {
        codigo: `EST${Date.now()}`,
        nombres: 'Prueba',
        apellidos: 'Automatizada',
        correo: `prueba${Date.now()}@test.com`,
        carrera: 'Ingenieria de Sistemas'
    };

    test('POST - Registrar estudiante', async () => {
        const respuesta = await request(estudiantesApp)
            .post('/')
            .send(estudiante);

        expect(respuesta.statusCode).toBe(201);
        estudianteId = respuesta.body.id;
    });

    test('GET - Obtener estudiantes', async () => {
        const respuesta = await request(estudiantesApp).get('/');

        expect(respuesta.statusCode).toBe(200);
        expect(Array.isArray(respuesta.body)).toBe(true);
        expect(respuesta.body.some(e => e.id === estudianteId)).toBe(true);
    });

    test('PUT - Actualizar estudiante', async () => {
        const respuesta = await request(estudiantesApp)
            .put(`/${estudianteId}`)
            .send({
                ...estudiante,
                carrera: 'Ingenieria de Software'
            });

        expect(respuesta.statusCode).toBe(200);
    });

    test('DELETE - Eliminar estudiante', async () => {
        const respuesta = await request(estudiantesApp)
            .delete(`/${estudianteId}`);

        expect(respuesta.statusCode).toBe(200);
    });
});

describe('Microservicio de cursos', () => {
    let cursoId;

    const curso = {
        codigo: `CUR${Date.now()}`,
        nombre: 'Curso de Prueba',
        creditos: 4,
        docente: 'Carlos Ramirez'
    };

    test('POST - Registrar curso', async () => {
        const respuesta = await request(cursosApp)
            .post('/')
            .send(curso);

        expect(respuesta.statusCode).toBe(201);
        cursoId = respuesta.body.id;
    });

    test('GET - Obtener cursos', async () => {
        const respuesta = await request(cursosApp).get('/');

        expect(respuesta.statusCode).toBe(200);
        expect(Array.isArray(respuesta.body)).toBe(true);
        expect(respuesta.body.some(c => c.id === cursoId)).toBe(true);
    });

    test('PUT - Actualizar curso', async () => {
        const respuesta = await request(cursosApp)
            .put(`/${cursoId}`)
            .send({
                ...curso,
                nombre: 'Curso de Prueba Actualizado'
            });

        expect(respuesta.statusCode).toBe(200);
    });

    test('DELETE - Eliminar curso', async () => {
        const respuesta = await request(cursosApp)
            .delete(`/${cursoId}`);

        expect(respuesta.statusCode).toBe(200);
    });
});

afterAll((done) => {
    db.end(done);
});