import productService from '../services/product.service.js';

function getProductData(body) {
  const { name, description, price, category, stock } = body;
  const data = {};

  if (name !== undefined) data.name = name;
  if (description !== undefined) data.description = description;
  if (price !== undefined) data.price = price;
  if (category !== undefined) data.category = category;
  if (stock !== undefined) data.stock = stock;

  return data;
}

export const getAllProducts = (req, res, next) => {
  try {
    const products = productService.getAllProducts(req.query.category);

    return res.status(200).json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    return next(error);
  }
};

export const getProductById = (req, res, next) => {
  try {
    const product = productService.getProductById(req.params.id);

    return res.status(200).json({
      success: true,
      data: product
    });
  } catch (error) {
    return next(error);
  }
};

export const createProduct = (req, res, next) => {
  try {
    const product = productService.createProduct(getProductData(req.body));

    return res.status(201).json({
      success: true,
      message: 'Produit créé avec succès',
      data: product
    });
  } catch (error) {
    return next(error);
  }
};

export const updateProduct = (req, res, next) => {
  try {
    const product = productService.updateProduct(
      req.params.id,
      getProductData(req.body)
    );

    return res.status(200).json({
      success: true,
      message: 'Produit mis à jour avec succès',
      data: product
    });
  } catch (error) {
    return next(error);
  }
};

export const patchProduct = (req, res, next) => {
  try {
    const product = productService.patchProduct(
      req.params.id,
      getProductData(req.body)
    );

    return res.status(200).json({
      success: true,
      message: 'Produit mis à jour avec succès',
      data: product
    });
  } catch (error) {
    return next(error);
  }
};

export const deleteProduct = (req, res, next) => {
  try {
    const product = productService.deleteProduct(req.params.id);

    return res.status(200).json({
      success: true,
      message: 'Produit supprimé avec succès',
      data: product
    });
  } catch (error) {
    return next(error);
  }
};
