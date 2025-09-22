
const express = require('express');
const router = express.Router();
const Product = require('../../models/Product');
const Category = require('../../models/Category');
const ProductAdminControllerClass = require('../../controllers/admin/ProductAdminController');
const productAdminController = new ProductAdminControllerClass();
const multer = require('multer');
const path = require('path');


// Multer config for product image upload
const storage = multer.diskStorage({
	destination: function (req, file, cb) {
		cb(null, path.join(process.cwd(), 'uploads/products'));
	},
	filename: function (req, file, cb) {
		cb(null, Date.now() + '-' + file.originalname);
	}
});
const upload = multer({ storage });


// GET /admin/products/edit/:id - Show edit product form
router.get('/products/edit/:id', productAdminController.showEditForm.bind(productAdminController));

// POST /admin/products/edit/:id - Handle product update
router.post('/products/edit/:id', upload.single('image'), productAdminController.updateProduct.bind(productAdminController));

// GET /admin/products - Render product listing page
router.get('/products', productAdminController.listProducts.bind(productAdminController));

// GET /admin/products/create - Show create product form
router.get('/products/create', productAdminController.showCreateForm.bind(productAdminController));

// POST /admin/products/create - Handle product creation
router.post('/products/create', upload.single('image'), productAdminController.createProduct.bind(productAdminController));

// POST /admin/products/delete-prompt/:id - Show flash message for delete confirmation
router.post('/products/delete-prompt/:id', async (req, res) => {
	req.flash('deletePrompt', 'Are you sure you want to delete this product?');
	const products = await Product.find().populate('category');
	res.render('admin/products', {
		products,
		deletePrompt: req.flash('deletePrompt'),
		deleteUrl: `/admin/products/delete/${req.params.id}`,
		success: req.flash('success'),
		error: req.flash('error')
	});
});

// POST /admin/products/delete/:id - Immediately delete product and image
router.post('/products/delete/:id', productAdminController.deleteProduct.bind(productAdminController));

module.exports = router;
