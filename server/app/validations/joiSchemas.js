const Joi = require('joi');

// Category validation schema
const categorySchema = Joi.object({
    name: Joi.string().min(2).max(50).required()
});

// Product validation schema
const productSchema = Joi.object({
    name: Joi.string().min(2).max(100).required(),
    category: Joi.string().required(),
    description: Joi.string().min(5).max(500).required(),
    // image will be validated by multer
});

module.exports = {
    categorySchema,
    productSchema
};
