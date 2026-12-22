import productRepository from '../repositories/product.repository.js';

function createNotFoundError() {
  const error = new Error('Produit non trouvé');
  error.statusCode = 404;
  return error;
}

function cleanProductData(data) {
  const cleanedData = { ...data };

  if (typeof cleanedData.name === 'string') {
    cleanedData.name = cleanedData.name.trim();
  }

  if (typeof cleanedData.description === 'string') {
    cleanedData.description = cleanedData.description.trim();
  }

  if (typeof cleanedData.category === 'string') {
    cleanedData.category = cleanedData.category.trim();
  }

  if (cleanedData.price !== undefined) {
    cleanedData.price = Number(cleanedData.price);
  }

  if (cleanedData.stock !== undefined) {
    cleanedData.stock = Number(cleanedData.stock);
  }

  return cleanedData;
}

const productService = {
  getAllProducts(category) {
    if (category) {
      return productRepository.findByCategory(category);
    }

    return productRepository.findAll();
  },

  getProductById(id) {
    const product = productRepository.findById(id);

    if (!product) {
      throw createNotFoundError();
    }

    return product;
  },

  createProduct(data) {
    const productData = cleanProductData(data);

    return productRepository.create({
      description: '',
      stock: 0,
      ...productData
    });
  },

  updateProduct(id, data) {
    this.getProductById(id);

    const productData = cleanProductData(data);

    return productRepository.update(id, {
      description: '',
      stock: 0,
      ...productData
    });
  },

  patchProduct(id, data) {
    this.getProductById(id);

    const productData = cleanProductData(data);
    return productRepository.update(id, productData);
  },

  deleteProduct(id) {
    this.getProductById(id);
    return productRepository.delete(id);
  }
};

export default productService;
