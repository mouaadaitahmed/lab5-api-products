import { Router } from 'express';
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getProductById,
  patchProduct,
  updateProduct
} from '../controllers/product.controller.js';
import {
  createProductValidator,
  updateProductValidator
} from '../middlewares/product.validator.js';

const router = Router();

router.get(
  '/',
  /* #swagger.tags = ['Products']
     #swagger.summary = 'Récupérer la liste des produits'
     #swagger.description = 'Retourne tous les produits, avec un filtre optionnel par catégorie.'
     #swagger.parameters['category'] = {
       in: 'query',
       description: 'Filtrer les produits par catégorie',
       required: false,
       type: 'string'
     }
     #swagger.responses[200] = {
       description: 'Liste des produits',
       schema: {
         success: true,
         count: 3,
         data: [{ $ref: '#/definitions/Product' }]
       }
     }
  */
  getAllProducts
);

router.get(
  '/:id',
  /* #swagger.tags = ['Products']
     #swagger.summary = 'Récupérer un produit par son identifiant'
     #swagger.parameters['id'] = {
       in: 'path',
       description: 'Identifiant du produit',
       required: true,
       type: 'string'
     }
     #swagger.responses[200] = {
       description: 'Produit trouvé',
       schema: {
         success: true,
         data: { $ref: '#/definitions/Product' }
       }
     }
     #swagger.responses[404] = {
       description: 'Produit non trouvé',
       schema: { $ref: '#/definitions/Error' }
     }
  */
  getProductById
);

router.post(
  '/',
  /* #swagger.tags = ['Products']
     #swagger.summary = 'Créer un produit'
     #swagger.parameters['body'] = {
       in: 'body',
       description: 'Données du produit à créer',
       required: true,
       schema: { $ref: '#/definitions/ProductInput' }
     }
     #swagger.responses[201] = {
       description: 'Produit créé',
       schema: {
         success: true,
         message: 'Produit créé avec succès',
         data: { $ref: '#/definitions/Product' }
       }
     }
     #swagger.responses[400] = {
       description: 'Données invalides',
       schema: { $ref: '#/definitions/ValidationError' }
     }
  */
  createProductValidator,
  createProduct
);

router.put(
  '/:id',
  /* #swagger.tags = ['Products']
     #swagger.summary = 'Remplacer un produit'
     #swagger.parameters['id'] = {
       in: 'path',
       description: 'Identifiant du produit',
       required: true,
       type: 'string'
     }
     #swagger.parameters['body'] = {
       in: 'body',
       description: 'Nouvelles données du produit',
       required: true,
       schema: { $ref: '#/definitions/ProductInput' }
     }
     #swagger.responses[200] = {
       description: 'Produit mis à jour',
       schema: {
         success: true,
         message: 'Produit mis à jour avec succès',
         data: { $ref: '#/definitions/Product' }
       }
     }
     #swagger.responses[400] = {
       description: 'Données invalides',
       schema: { $ref: '#/definitions/ValidationError' }
     }
     #swagger.responses[404] = {
       description: 'Produit non trouvé',
       schema: { $ref: '#/definitions/Error' }
     }
  */
  updateProductValidator,
  updateProduct
);

router.patch(
  '/:id',
  /* #swagger.tags = ['Products']
     #swagger.summary = 'Modifier partiellement un produit'
     #swagger.parameters['id'] = {
       in: 'path',
       description: 'Identifiant du produit',
       required: true,
       type: 'string'
     }
     #swagger.parameters['body'] = {
       in: 'body',
       description: 'Champs du produit à modifier',
       required: true,
       schema: { $ref: '#/definitions/ProductUpdate' }
     }
     #swagger.responses[200] = {
       description: 'Produit mis à jour',
       schema: {
         success: true,
         message: 'Produit mis à jour avec succès',
         data: { $ref: '#/definitions/Product' }
       }
     }
     #swagger.responses[400] = {
       description: 'Données invalides',
       schema: { $ref: '#/definitions/ValidationError' }
     }
     #swagger.responses[404] = {
       description: 'Produit non trouvé',
       schema: { $ref: '#/definitions/Error' }
     }
  */
  updateProductValidator,
  patchProduct
);

router.delete(
  '/:id',
  /* #swagger.tags = ['Products']
     #swagger.summary = 'Supprimer un produit'
     #swagger.parameters['id'] = {
       in: 'path',
       description: 'Identifiant du produit',
       required: true,
       type: 'string'
     }
     #swagger.responses[200] = {
       description: 'Produit supprimé',
       schema: {
         success: true,
         message: 'Produit supprimé avec succès',
         data: { $ref: '#/definitions/Product' }
       }
     }
     #swagger.responses[404] = {
       description: 'Produit non trouvé',
       schema: { $ref: '#/definitions/Error' }
     }
  */
  deleteProduct
);

export default router;
