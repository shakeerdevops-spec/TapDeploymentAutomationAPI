import { PORT } from '@src/config';
import swaggerAutogen from 'swagger-autogen';

const doc = {
  info: {
    title: 'API Documentation',
    description: 'API Documentation for your project',
    version: '1.0.0',
  },
  host: `localhost:${PORT}`,
  schemes: ['http'],
  basePath: '/api',
};

const outputFile = './src/common/documentation/swaggerOutput.json';
const endpointsFiles = ['./src/routes/index.ts'];

swaggerAutogen()(outputFile, endpointsFiles, doc).then(() => {
  console.log('Swagger documentation generated');
});
