const express = require('express');
const router = express.Router();
const CategoryController = require('../../controllers/api/CategoryController');

// List all categories
router.get('/categories', CategoryController.list);

// Add new category
router.post('/categories/create', CategoryController.create);

// Update category (using POST)
router.post('/categories/update/:id', CategoryController.update);

// Soft delete category
router.delete('/categories/delete/:id', CategoryController.delete);

module.exports = router;
