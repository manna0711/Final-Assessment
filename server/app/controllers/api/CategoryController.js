const Category = require('../../models/Category');
const slugify = require('slugify');
const httpStatusCode = require('../../helper/httpStatusCode');
const { categorySchema } = require('../../validations/joiSchemas');


class CategoryController {
    // List all categories (excluding soft-deleted)
    async list(req, res) {
        try {
            const categories = await Category.find({ isDeleted: false });
            res.json(categories);
        } catch (err) {
            // console.error('Category List Error:', err);
            res.status(httpStatusCode.InternalServerError).json({ error: 'Server error' });
        }
    }

    // Add new category
    async create(req, res) {
        try {
            const { error } = categorySchema.validate(req.body);
            if (error) {
                return res.status(httpStatusCode.BadRequest).json({ error: error.details[0].message });
            }
            const { name } = req.body;
            const slug = slugify(name, { lower: true });
            const category = new Category({ name, slug });
            await category.save();
            res.status(httpStatusCode.Create).json(category);
        } catch (err) {
            // console.error('Category Create Error:', err);
            res.status(httpStatusCode.InternalServerError).json({ error: 'Server error' });
        }
    }

    // Update category
    async update(req, res) {
        try {
            const { error } = categorySchema.validate(req.body);
            if (error) {
                return res.status(httpStatusCode.BadRequest).json({ error: error.details[0].message });
            }
            const { id } = req.params;
            const { name } = req.body;
            const slug = slugify(name, { lower: true });
            const category = await Category.findByIdAndUpdate(id, { name, slug }, { new: true });
            if (!category) return res.status(httpStatusCode.NotFound).json({ error: 'Category not found' });
            res.status(httpStatusCode.Ok).json(category);
        } catch (err) {
            //console.error('Category Update Error:', err);
            res.status(httpStatusCode.InternalServerError).json({ error: 'Server error' });
        }
    }

    // Soft delete category
    async delete(req, res) {
        try {
            const { id } = req.params;
            const category = await Category.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
            if (!category) return res.status(httpStatusCode.NotFound).json({ error: 'Category not found' });
            res.status(httpStatusCode.Ok).json({ message: 'Category deleted', category });
        } catch (err) {
            // console.error('Category Delete Error:', err);
            res.status(httpStatusCode.InternalServerError).json({ error: 'Server error' });
        }
    }
}

module.exports = new CategoryController();
