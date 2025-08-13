import { SwaggerOptions } from 'swagger-ui-express';
import path from 'path';

const swaggerOptions: SwaggerOptions = {
  swaggerOptions: {
    docExpansion: 'none',
  },
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Documentation',
      version: '1.0.0',
      description: 'API documentation for your application.',
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 3000}`,
      },
    ],
  },
  apis: [path.join(__dirname, 'routes/*.ts')], // Path to your API routes
};

export default swaggerOptions;
