const express = require('express');
const router = express.Router();
const Product = require('../../models/Product');

// GET /site/products - Show all product details
router.get('/products', async (req, res) => {
    const products = await Product.find().populate('category');
    res.render('site/products', { products });
});

module.exports = router;
