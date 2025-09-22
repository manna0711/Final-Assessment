const Product = require('../../models/Product');
const Category = require('../../models/Category');
const slugify = require('slugify');
const fs = require('fs');
const path = require('path');
const httpStatusCode = require('../../helper/httpStatusCode');
const { productSchema } = require('../../validations/joiSchemas');


class ProductController {
    // List all products (excluding soft-deleted)
    async list(req, res) {
        try {
            const products = await Product.find({ isDeleted: false }).populate('category', 'name');
            res.json(products);
        } catch (err) {
            res.status(httpStatusCode.InternalServerError).json({ error: 'Server error' });
        }
    }

    // Create product
    async create(req, res) {
        try {
            const { error } = productSchema.validate(req.body);
            if (error) {
                return res.status(httpStatusCode.BadRequest).json({ error: error.details[0].message });
            }
            const { name, category, description } = req.body;
            if (!req.file) {
                return res.status(httpStatusCode.BadRequest).json({ error: 'Image is required' });
            }
            const slug = slugify(name, { lower: true });
            // Save only the filename
            const image = req.file.filename;
            const product = new Product({ name, slug, category, description, image });
            await product.save();
            res.status(httpStatusCode.Create).json(product);
        } catch (err) {
            res.status(httpStatusCode.InternalServerError).json({ error: 'Server error' });
        }
    }

    // Update product
    async update(req, res) {
        try {
            const { error } = productSchema.validate(req.body);
            if (error) {
                return res.status(httpStatusCode.BadRequest).json({ error: error.details[0].message });
            }
            const { id } = req.params;
            const { name, category, description } = req.body;
            const slug = slugify(name, { lower: true });
            let updateData = { name, slug, category, description };
            const product = await Product.findById(id);
            if (!product) return res.status(httpStatusCode.NotFound).json({ error: 'Product not found' });
            // Handle image update
            if (req.file) {
                // Delete old image
                const oldImagePath = path.join(process.cwd(), 'uploads/products', product.image);
                console.log('Attempting to delete old image:', oldImagePath);
                if (fs.existsSync(oldImagePath)) {
                    fs.unlinkSync(oldImagePath);
                }
                // Save only the filename
                updateData.image = req.file.filename;
            }
            const updatedProduct = await Product.findByIdAndUpdate(id, updateData, { new: true });
            res.status(httpStatusCode.Ok).json(updatedProduct);
        } catch (err) {
            res.status(httpStatusCode.InternalServerError).json({ error: 'Server error' });
        }
    }

    // Delete product (soft delete + image delete)
    async delete(req, res) {
        try {
            const { id } = req.params;
            const product = await Product.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
            if (!product) return res.status(httpStatusCode.NotFound).json({ error: 'Product not found' });
            // Delete image file
            const imagePath = path.join(process.cwd(), 'uploads/products', product.image);
            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }
            res.status(httpStatusCode.Ok).json({ message: 'Product deleted', product });
        } catch (err) {
            res.status(httpStatusCode.InternalServerError).json({ error: 'Server error' });
        }
    }
}

module.exports = new ProductController();
