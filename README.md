# Sistema Académico - PA3

## Descripción
Sistema académico desarrollado mediante una arquitectura de microservicios REST.

## Tecnologías utilizadas
- Node.js
- Express
- MySQL
- Jest
- Supertest
- Git y GitHub

## Microservicios

### Estudiantes
Permite registrar, consultar, actualizar y eliminar estudiantes.

Puerto: 3001

### Cursos
Permite registrar, consultar, actualizar y eliminar cursos.

Puerto: 3002

## Pruebas automatizadas
Se utilizan Jest y Supertest para comprobar las operaciones CRUD de ambos microservicios.

Para ejecutar las pruebas:

npm test