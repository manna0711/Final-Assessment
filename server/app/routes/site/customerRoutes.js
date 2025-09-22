const express = require('express');
const router = express.Router();
const Product = require('../../models/Product');
const Category = require('../../models/Category');

// Homepage: list products, filter, search
router.get('/', async (req, res) => {
    const { category, search } = req.query;
    let filter = {};
    if (category) filter.category = category;
    if (search) {
        filter.$or = [
            { name: { $regex: search, $options: 'i' } },
            { description: { $regex: search, $options: 'i' } }
        ];
    }
    const products = await Product.find(filter).populate('category');
    const categories = await Category.find();
    res.render('site/home', {
        products,
        categories,
        selectedCategory: category || '',
        search: search || ''
    });
});

// Product detail by slug or id
router.get('/product/:slugOrId', async (req, res) => {
    let product = await Product.findOne({ slug: req.params.slugOrId }).populate('category');
    if (!product) {
        product = await Product.findById(req.params.slugOrId).populate('category');
    }
    if (!product) {
        return res.status(404).send('Product not found');
    }
    res.render('site/product-detail', { product });
});

module.exports = router;
