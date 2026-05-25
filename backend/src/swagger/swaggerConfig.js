const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Mesa de Ayuda e Inventario TI',
      version: '1.0.0',
      description:
        'Documentacion de la API REST para el Sistema de Mesa de Ayuda (Help Desk) ' +
        'e Inventario Tecnologico. Permite gestionar tickets de soporte y activos TI ' +
        'asignados a usuarios de la organizacion.',
    },
    servers: [
      { url: 'http://localhost:5000/api', description: 'Servidor de desarrollo' },
      { url: 'https://api.helpdesk-ti.com/api', description: 'Servidor de produccion' },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Ingrese el token JWT obtenido en /auth/login',
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  // Rutas donde swagger buscara los comentarios JSDoc
  apis: ['./src/routes/*.js', './src/models/*.js'],
};

module.exports = swaggerJsdoc(options);
