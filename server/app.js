

const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const flash = require('connect-flash');
const session = require('express-session');
const dbCon = require('./app/config/dbcon');

// Load env vars
dotenv.config();

// DB connection
dbCon();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session and flash setup
app.use(session({
    secret: 'your_secret_key',
    resave: false,
    saveUninitialized: true
}));
app.use(flash());

// EJS setup
app.set('view engine','ejs');
app.set('views','views')

// Serve static files for uploads and public assets
const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, '/uploads')));
app.use(express.static(path.join(__dirname, 'public')));

// API routes
//Category routes
const categoryRoutes = require('./app/routes/api/categoryRoutes');
app.use('/api', categoryRoutes);
//Product routes
const productRoutes = require('./app/routes/api/productRoutes');
app.use('/api', productRoutes);

//Admin routes
// Admin view routes
const dashboardRoutes = require('./app/routes/admin/dashboardRoutes');
app.use('/admin', dashboardRoutes);

// Admin product listing route
const adminProductRoutes = require('./app/routes/admin/productRoutes');
app.use('/admin', adminProductRoutes);


// Admin category listing route
const adminCategoryRoutes = require('./app/routes/admin/categoryRoutes');
app.use('/admin', adminCategoryRoutes);

// Site product details route
const siteRoutes = require('./app/routes/site/siteRoutes');
app.use('/site', siteRoutes);

// ...existing code...
// Error handling middleware (placeholder)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
});

// Register customer portal routes last so homepage is not shadowed
const customerRoutes = require('./app/routes/site/customerRoutes');
app.use('/', customerRoutes);


// Error handling middleware (placeholder)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
});

// Server
const port = process.env.PORT || 3005;
app.listen(port, () => {
    console.log(`✅ server running on port ${port}`);
});