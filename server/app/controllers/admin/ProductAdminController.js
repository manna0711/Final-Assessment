const slugify = require('slugify');
const Product = require('../../models/Product');

class ProductAdminController {
    // Handle product creation
    async createProduct(req, res) {
        const Category = require('../../models/Category');
        const { name, description, category } = req.body;
        let image = null;
        if (req.file) {
            image = req.file.filename;
        }
        try {
            const slug = require('slugify')(name, { lower: true });
            const Product = require('../../models/Product');
            const product = new Product({ name, slug, description, category, image });
            await product.save();
            req.flash('success', 'Product created successfully!');
            res.redirect('/admin/products');
        } catch (err) {
            req.flash('error', 'Failed to create product.');
            // reload form with categories
            const categories = await Category.find();
            res.render('admin/product-create', {
                categories,
                success: '',
                error: 'Failed to create product.'
            });
        }
    }
    // Render edit product form
    async showEditForm(req, res) {
        const Product = require('../../models/Product');
        const Category = require('../../models/Category');
        try {
            const product = await Product.findById(req.params.id).populate('category');
            const categories = await Category.find();
            if (!product) {
                req.flash('error', 'Product not found.');
                return res.redirect('/admin/products');
            }
            res.render('admin/product-edit', {
                product,
                categories,
                success: req.flash('success'),
                error: req.flash('error')
            });
        } catch (err) {
            req.flash('error', 'Failed to load product.');
            res.redirect('/admin/products');
        }
    }

    // Handle product update
    async updateProduct(req, res) {
        const Product = require('../../models/Product');
        const slugify = require('slugify');
        try {
            const { name, description, category } = req.body;
            const slug = slugify(name, { lower: true });
            let updateData = { name, slug, description, category };
            const product = await Product.findById(req.params.id);
            if (!product) {
                req.flash('error', 'Product not found.');
                return res.redirect('/admin/products');
            }
            if (req.file) {
                // Delete old image
                const fs = require('fs');
                const path = require('path');
                const oldImagePath = path.join(process.cwd(), 'uploads/products', product.image);
                if (fs.existsSync(oldImagePath)) {
                    fs.unlinkSync(oldImagePath);
                }
                updateData.image = req.file.filename;
            }
            await Product.findByIdAndUpdate(req.params.id, updateData);
            req.flash('success', 'Product updated successfully!');
            res.redirect('/admin/products');
        } catch (err) {
            req.flash('error', 'Failed to update product.');
            res.redirect('/admin/products/edit/' + req.params.id);
        }
    }
    // Render product listing page
    async listProducts(req, res) {
        try {
            const products = await Product.find().populate('category');
            res.render('admin/products', {
                products,
                success: req.flash('success'),
                error: req.flash('error')
            });
        } catch (err) {
            res.render('admin/products', {
                products: [],
                success: '',
                error: 'Failed to load products.'
            });
        }
    }

    // Render create product form
    async showCreateForm(req, res) {
        const Category = require('../../models/Category');
        try {
            const categories = await Category.find();
            res.render('admin/product-create', {
                categories,
                success: req.flash('success'),
                error: req.flash('error')
            });
        } catch (err) {
            res.render('admin/product-create', {
                categories: [],
                success: '',
                error: 'Failed to load categories.'
            });
        }
    }

        // Render delete confirmation page
        async showDeleteForm(req, res) {
            const Product = require('../../models/Product');
            try {
                const product = await Product.findById(req.params.id).populate('category');
                if (!product) {
                    req.flash('error', 'Product not found.');
                    return res.redirect('/admin/products');
                }
                res.render('admin/product-delete', {
                    product,
                    success: req.flash('success'),
                    error: req.flash('error')
                });
            } catch (err) {
                req.flash('error', 'Failed to load product.');
                res.redirect('/admin/products');
            }
        }

        // Handle product deletion
        async deleteProduct(req, res) {
            const Product = require('../../models/Product');
            const fs = require('fs');
            const path = require('path');
            try {
                const product = await Product.findById(req.params.id);
                if (!product) {
                    req.flash('error', 'Product not found.');
                    return res.redirect('/admin/products');
                }
                // Delete image file
                if (product.image) {
                    const imagePath = path.join(process.cwd(), 'uploads/products', product.image);
                    if (fs.existsSync(imagePath)) {
                        fs.unlinkSync(imagePath);
                    }
                }
                await Product.findByIdAndDelete(req.params.id);
                req.flash('success', 'Product deleted successfully!');
                res.redirect('/admin/products');
            } catch (err) {
                req.flash('error', 'Failed to delete product.');
                res.redirect('/admin/products');
            }
        }
}

module.exports = ProductAdminController;
