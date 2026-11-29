const express = require('express');
const app = express();

const cursosRoutes = require('./cursos.routes');

app.use(express.json());
app.use('/', cursosRoutes);

const PORT = 3002;

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Microservicio de cursos activo en http://localhost:${PORT}`);
    });
}

module.exports = app;