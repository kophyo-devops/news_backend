const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
require('dotenv').config();

const options = {
    definition: {
        openapi: '3.0.3',
        info: {
            title: 'News Media Backend API',
            version: '1.0.0',
            description: 'API documentation for pure JS Express service',
        },
        servers: [
            {
                url: `http://localhost:${process.env.PORT}`,
                description: 'Local server',
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    schema: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
        },
    },
    apis: ['./src/routes/*.js'],
};

const openApiSpec = swaggerJsdoc(options);

function setupSwagger(app) {
    app.use('/openapi/v1/api-docs', swaggerUi.serve, swaggerUi.setup(openApiSpec));

    app.get('/openapi/v1/api-docs.json', (req, res) => {
        res.setHeader('Content-Type', 'application/json');
        res.send(openApiSpec);
    });
}

module.exports = { setupSwagger };