const Product = require('../../models/Product');
const Category = require('../../models/Category');

class AdminViewController {
    // Render dashboard with product and category counts
    async dashboard(req, res) {
        try {
            const productCount = await Product.countDocuments({ isDeleted: false });
            const categoryCount = await Category.countDocuments({ isDeleted: false });
            res.render('admin/dashboard', {
                productCount,
                categoryCount
            });
        } catch (err) {
            res.status(500).send('Error loading dashboard');
        }
    }
}

module.exports = new AdminViewController();
