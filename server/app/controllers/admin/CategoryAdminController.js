const Category = require('../../models/Category');

class CategoryAdminController {
    // List all categories
    async listCategories(req, res) {
        try {
            const categories = await Category.find();
            res.render('admin/categories', {
                categories,
                success: req.flash('success'),
                error: req.flash('error')
            });
        } catch (err) {
            res.render('admin/categories', {
                categories: [],
                success: '',
                error: 'Failed to load categories.'
            });
        }
    }

    // Show create category form
    async showCreateForm(req, res) {
        res.render('admin/category-create', {
            success: req.flash('success'),
            error: req.flash('error')
        });
    }

    // Handle category creation
    async createCategory(req, res) {
        const slugify = require('slugify');
        const { name } = req.body;
        try {
            const slug = slugify(name, { lower: true });
            const category = new Category({ name, slug });
            await category.save();
            req.flash('success', 'Category created successfully!');
            res.redirect('/admin/categories');
        } catch (err) {
            req.flash('error', 'Failed to create category.');
            res.redirect('/admin/categories/create');
        }
    }

    // Show edit category form
    async showEditForm(req, res) {
        try {
            const category = await Category.findById(req.params.id);
            if (!category) {
                req.flash('error', 'Category not found.');
                return res.redirect('/admin/categories');
            }
            res.render('admin/category-edit', {
                category,
                success: req.flash('success'),
                error: req.flash('error')
            });
        } catch (err) {
            req.flash('error', 'Failed to load category.');
            res.redirect('/admin/categories');
        }
    }

    // Handle category update
    async updateCategory(req, res) {
        const { name, description } = req.body;
        try {
            await Category.findByIdAndUpdate(req.params.id, { name, description });
            req.flash('success', 'Category updated successfully!');
            res.redirect('/admin/categories');
        } catch (err) {
            req.flash('error', 'Failed to update category.');
            res.redirect('/admin/categories/edit/' + req.params.id);
        }
    }

    // Handle category deletion
    async deleteCategory(req, res) {
        try {
            const Product = require('../../models/Product');
            const fs = require('fs');
            const path = require('path');
            // Find products with this category
            const products = await Product.find({ category: req.params.id });
            // Delete product images
            for (const product of products) {
                if (product.image) {
                    const imagePath = path.join(process.cwd(), 'uploads/products', product.image);
                    if (fs.existsSync(imagePath)) {
                        fs.unlinkSync(imagePath);
                    }
                }
            }
            // Delete products
            await Product.deleteMany({ category: req.params.id });
            // Delete category
            await Category.findByIdAndDelete(req.params.id);
            req.flash('success', 'Category and its products deleted successfully!');
            res.redirect('/admin/categories');
        } catch (err) {
            req.flash('error', 'Failed to delete category and its products.');
            res.redirect('/admin/categories');
        }
    }
}

module.exports = CategoryAdminController;
