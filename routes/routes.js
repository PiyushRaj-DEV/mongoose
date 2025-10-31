const express = require('express');
const router = express.Router();
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getProductsByCategory
} = require('../controllers/productController');

// Base routes
router.route('/')
  .get(getAllProducts)
  .post(createProduct);

// Category route (must be before /:id to avoid conflicts)
router.route('/category/:category')
  .get(getProductsByCategory);

// ID-based routes
router.route('/:id')
  .get(getProductById)
  .put(updateProduct)
  .delete(deleteProduct);

module.exports = router;
