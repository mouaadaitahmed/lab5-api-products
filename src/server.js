import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { readFileSync } from 'fs';
import swaggerUi from 'swagger-ui-express';
import errorHandler from './middlewares/errorHandler.js';
import productRoutes from './routes/product.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const swaggerDocument = JSON.parse(
  readFileSync(new URL('./docs/swagger-output.json', import.meta.url), 'utf8')
);

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  /* #swagger.tags = ['Products']
     #swagger.summary = 'Tester le serveur'
     #swagger.responses[200] = {
       description: 'Serveur en fonctionnement',
       schema: {
         success: true,
         message: 'API Products - Serveur en fonctionnement'
       }
     }
  */
  return res.status(200).json({
    success: true,
    message: 'API Products - Serveur en fonctionnement',
    data: {
      documentation: '/api-docs',
      products: '/api/products'
    }
  });
});

app.use('/api/products', productRoutes);

app.get('/api-docs.json', (req, res) => {
  return res.status(200).json(swaggerDocument);
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: 'Route non trouvée'
  });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
  console.log(`Documentation Swagger : http://localhost:${PORT}/api-docs`);
});
