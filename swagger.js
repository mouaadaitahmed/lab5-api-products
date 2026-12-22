import swaggerAutogen from 'swagger-autogen';

const doc = {
  info: {
    title: 'API Products',
    description: 'API REST de gestion de produits avec Node.js et Express',
    version: '1.0.0'
  },
  host: 'localhost:3000',
  basePath: '/',
  schemes: ['http'],
  consumes: ['application/json'],
  produces: ['application/json'],
  tags: [
    {
      name: 'Products',
      description: 'Gestion des produits'
    }
  ],
  definitions: {
    Product: {
      id: '1',
      name: 'Laptop Dell XPS 15',
      description: 'Ordinateur portable Dell XPS 15 avec écran 15 pouces',
      price: 1299.99,
      category: 'Électronique',
      stock: 10,
      createdAt: '2026-12-22T10:00:00.000Z',
      updatedAt: '2026-12-22T10:00:00.000Z'
    },
    ProductInput: {
      $name: 'Clavier mécanique',
      description: 'Clavier mécanique rétroéclairé',
      $price: 79.99,
      $category: 'Électronique',
      stock: 25
    },
    ProductUpdate: {
      name: 'Clavier mécanique RGB',
      description: 'Clavier mécanique rétroéclairé RGB',
      price: 89.99,
      category: 'Électronique',
      stock: 20
    },
    Error: {
      success: false,
      message: 'Produit non trouvé'
    },
    ValidationError: {
      success: false,
      errors: [
        {
          field: 'name',
          message: 'Le nom du produit est requis'
        }
      ]
    }
  }
};

const outputFile = './src/docs/swagger-output.json';
const endpointsFiles = ['./src/server.js'];

swaggerAutogen()(outputFile, endpointsFiles, doc);
