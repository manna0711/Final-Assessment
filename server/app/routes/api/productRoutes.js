const express = require('express');
const router = express.Router();
const ProductController = require('../../controllers/api/ProductController');
const productImageUpload = require('../../utils/productImageUpload');

// List all products
router.get('/products', ProductController.list);

// Create product
router.post('/products/create', productImageUpload.single('image'), ProductController.create);

// Update product
router.post('/products/update/:id', productImageUpload.single('image'), ProductController.update);

// Delete product
router.delete('/products/delete/:id', ProductController.delete);

module.exports = router;
