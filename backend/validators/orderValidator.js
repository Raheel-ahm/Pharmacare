const Joi = require("joi");

const createOrderSchema = Joi.object({
  items: Joi.array()
    .items(
      Joi.object({
        name: Joi.string().required().messages({
          "any.required": "Item name is required",
        }),
        price: Joi.number().positive().required().messages({
          "number.positive": "Price must be a positive number",
          "any.required": "Item price is required",
        }),
        quantity: Joi.number().integer().min(1).required().messages({
          "number.min": "Quantity must be at least 1",
          "any.required": "Item quantity is required",
        }),
      })
    )
    .min(1)
    .required()
    .messages({
      "array.min": "Order must contain at least one item",
      "any.required": "Items are required",
    }),
  deliveryDetails: Joi.object({
    name: Joi.string().min(2).max(100).required().messages({
      "any.required": "Delivery name is required",
    }),
    phone: Joi.string()
      .pattern(/^[0-9+\-() ]{7,20}$/)
      .required()
      .messages({
        "string.pattern.base": "Please provide a valid phone number",
        "any.required": "Delivery phone is required",
      }),
    address: Joi.string().min(5).max(500).required().messages({
      "any.required": "Delivery address is required",
    }),
    email: Joi.string().email().allow("", null).optional().messages({
      "string.email": "Please provide a valid email address",
    }),
    payment: Joi.string().valid("cod", "card").optional(),
  })
    .required()
    .messages({
      "any.required": "Delivery details are required",
    }),
  status: Joi.string()
    .valid("Pending", "Confirmed", "Shipped", "Delivered", "Cancelled")
    .optional(),
});

const updateOrderSchema = Joi.object({
  items: Joi.array()
    .items(
      Joi.object({
        name: Joi.string().required(),
        price: Joi.number().positive().required(),
        quantity: Joi.number().integer().min(1).required(),
      })
    )
    .min(1)
    .optional(),
  deliveryDetails: Joi.object({
    name: Joi.string().min(2).max(100).optional(),
    phone: Joi.string()
      .pattern(/^[0-9+\-() ]{7,20}$/)
      .optional(),
    address: Joi.string().min(5).max(500).optional(),
    email: Joi.string().email().allow("", null).optional(),
    payment: Joi.string().valid("cod", "card").optional(),
  }).optional(),
  status: Joi.string()
    .valid("Pending", "Confirmed", "Shipped", "Delivered", "Cancelled")
    .optional(),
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
  validateCreateOrder: validate(createOrderSchema),
  validateUpdateOrder: validate(updateOrderSchema),
};
