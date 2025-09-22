const express = require('express');
const router = express.Router();
const CategoryAdminControllerClass = require('../../controllers/admin/CategoryAdminController');
const categoryAdminController = new CategoryAdminControllerClass();

// GET /admin/categories - List categories
router.get('/categories', categoryAdminController.listCategories.bind(categoryAdminController));

// GET /admin/categories/create - Show create form
router.get('/categories/create', categoryAdminController.showCreateForm.bind(categoryAdminController));

// POST /admin/categories/create - Handle creation
router.post('/categories/create', categoryAdminController.createCategory.bind(categoryAdminController));

// GET /admin/categories/edit/:id - Show edit form
router.get('/categories/edit/:id', categoryAdminController.showEditForm.bind(categoryAdminController));

// POST /admin/categories/edit/:id - Handle update
router.post('/categories/edit/:id', categoryAdminController.updateCategory.bind(categoryAdminController));

// POST /admin/categories/delete/:id - Handle deletion
router.post('/categories/delete/:id', categoryAdminController.deleteCategory.bind(categoryAdminController));

module.exports = router;
