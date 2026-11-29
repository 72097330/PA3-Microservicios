
const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

// Importar las rutas de estudiantes y cursos
const estudiantesRoutes = require('./estudiantes/estudiantes.routes');
const cursosRoutes = require('./cursos/cursos.routes');

// Ruta principal
app.get('/', (req, res) => {
    res.json({
        mensaje: 'API del sistema académico funcionando correctamente',
        estado: 'Activo'
    });
});

// Rutas de los microservicios
app.use('/estudiantes', estudiantesRoutes);
app.use('/cursos', cursosRoutes);

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
