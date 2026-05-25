const Joi = require("joi");

const createProductSchema = Joi.object({
  name: Joi.string().min(2).max(200).required().messages({
    "any.required": "Product name is required",
  }),
  description: Joi.string().min(5).max(1000).required().messages({
    "any.required": "Product description is required",
  }),
  price: Joi.number().positive().required().messages({
    "number.positive": "Price must be a positive number",
    "any.required": "Price is required",
  }),
  category: Joi.string().max(100).optional(),
  image: Joi.string().max(500).allow("", null).optional(),
  inStock: Joi.boolean().optional(),
  stock: Joi.number().integer().min(0).optional(),
  discount: Joi.number().min(0).max(100).optional().messages({
    "number.max": "Discount cannot exceed 100%",
  }),
});

const updateProductSchema = Joi.object({
  name: Joi.string().min(2).max(200).optional(),
  description: Joi.string().min(5).max(1000).optional(),
  price: Joi.number().positive().optional(),
  category: Joi.string().max(100).optional(),
  image: Joi.string().max(500).allow("", null).optional(),
  inStock: Joi.boolean().optional(),
  stock: Joi.number().integer().min(0).optional(),
  discount: Joi.number().min(0).max(100).optional(),
}).min(1).messages({
  "object.min": "At least one field must be provided to update",
});

const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) {
      return next(error);
    }
    next();
  };
};

module.exports = {
  validateCreateProduct: validate(createProductSchema),
  validateUpdateProduct: validate(updateProductSchema),
};
