import { v4 as uuidv4 } from 'uuid';
import Product from '../models/Product.js';

let products = [
  new Product({
    id: '1',
    name: 'Laptop Dell XPS 15',
    description: 'Ordinateur portable Dell XPS 15 avec écran 15 pouces',
    price: 1299.99,
    category: 'Électronique',
    stock: 10
  }),
  new Product({
    id: '2',
    name: 'iPhone 15 Pro',
    description: 'Smartphone Apple iPhone 15 Pro',
    price: 999.99,
    category: 'Électronique',
    stock: 15
  }),
  new Product({
    id: '3',
    name: 'Bureau Ergonomique',
    description: 'Bureau ergonomique réglable en hauteur',
    price: 299.99,
    category: 'Mobilier',
    stock: 5
  })
];

const productRepository = {
  findAll() {
    return products;
  },

  findById(id) {
    return products.find((product) => product.id === id) || null;
  },

  findByCategory(category) {
    return products.filter(
      (product) => product.category.toLowerCase() === category.toLowerCase()
    );
  },

  create(data) {
    const product = new Product({
      id: uuidv4(),
      ...data
    });

    products.push(product);
    return product;
  },

  update(id, data) {
    const index = products.findIndex((product) => product.id === id);

    if (index === -1) {
      return null;
    }

    const currentProduct = products[index];

    products[index] = new Product({
      ...currentProduct.toJSON(),
      ...data,
      id: currentProduct.id,
      createdAt: currentProduct.createdAt,
      updatedAt: new Date().toISOString()
    });

    return products[index];
  },

  delete(id) {
    const index = products.findIndex((product) => product.id === id);

    if (index === -1) {
      return null;
    }

    const [deletedProduct] = products.splice(index, 1);
    return deletedProduct;
  },

  count() {
    return products.length;
  }
};

export default productRepository;
