const express = require('express');
const router = express.Router();
const AdminViewController = require('../../controllers/admin/AdminViewController');

// Admin dashboard route
router.get('/dashboard', AdminViewController.dashboard);

module.exports = router;
