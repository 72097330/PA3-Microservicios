const express = require('express');
const app = express();

const estudiantesRoutes = require('./estudiantes.routes');

app.use(express.json());
app.use('/', estudiantesRoutes);

const PORT = 3001;

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Microservicio de estudiantes activo en http://localhost:${PORT}`);
    });
}

module.exports = app;