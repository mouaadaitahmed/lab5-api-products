import { body, validationResult } from 'express-validator';

export const validateProduct = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map((error) => ({
        field: error.path,
        message: error.msg
      }))
    });
  }

  return next();
};

export const createProductValidator = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Le nom du produit est requis')
    .bail()
    .isLength({ min: 3, max: 100 })
    .withMessage('Le nom doit contenir entre 3 et 100 caractères'),

  body('description')
    .optional({ nullable: true })
    .trim()
    .isLength({ max: 500 })
    .withMessage('La description ne doit pas dépasser 500 caractères'),

  body('price')
    .notEmpty()
    .withMessage('Le prix du produit est requis')
    .bail()
    .isFloat({ gt: 0 })
    .withMessage('Le prix doit être un nombre supérieur à 0')
    .toFloat(),

  body('category')
    .trim()
    .notEmpty()
    .withMessage('La catégorie du produit est requise'),

  body('stock')
    .optional({ nullable: true })
    .isInt({ min: 0 })
    .withMessage('Le stock doit être un entier supérieur ou égal à 0')
    .toInt(),

  validateProduct
];

export const updateProductValidator = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Le nom doit contenir entre 3 et 100 caractères'),

  body('description')
    .optional({ nullable: true })
    .trim()
    .isLength({ max: 500 })
    .withMessage('La description ne doit pas dépasser 500 caractères'),

  body('price')
    .optional()
    .isFloat({ gt: 0 })
    .withMessage('Le prix doit être un nombre supérieur à 0')
    .toFloat(),

  body('category')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('La catégorie du produit est requise'),

  body('stock')
    .optional({ nullable: true })
    .isInt({ min: 0 })
    .withMessage('Le stock doit être un entier supérieur ou égal à 0')
    .toInt(),

  validateProduct
];
