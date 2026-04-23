const Joi = require("joi");

const createAppointmentSchema = Joi.object({
  name: Joi.string().min(2).max(100).required().messages({
    "string.min": "Name must be at least 2 characters",
    "string.max": "Name must not exceed 100 characters",
    "any.required": "Name is required",
  }),
  email: Joi.string().email().required().messages({
    "string.email": "Please provide a valid email address",
    "any.required": "Email is required",
  }),
  phone: Joi.string()
    .pattern(/^[0-9+\-() ]{7,20}$/)
    .required()
    .messages({
      "string.pattern.base": "Please provide a valid phone number",
      "any.required": "Phone number is required",
    }),
  department: Joi.string()
    .valid("Cardiology", "Dermatology", "Neurology", "Pediatrics")
    .required()
    .messages({
      "any.only":
        "Department must be one of: Cardiology, Dermatology, Neurology, Pediatrics",
      "any.required": "Department is required",
    }),
  date: Joi.string().required().messages({
    "any.required": "Date is required",
  }),
  message: Joi.string().max(500).allow("", null).optional(),
});

const updateAppointmentSchema = Joi.object({
  name: Joi.string().min(2).max(100).optional(),
  email: Joi.string().email().optional(),
  phone: Joi.string()
    .pattern(/^[0-9+\-() ]{7,20}$/)
    .optional(),
  department: Joi.string()
    .valid("Cardiology", "Dermatology", "Neurology", "Pediatrics")
    .optional(),
  date: Joi.string().optional(),
  message: Joi.string().max(500).allow("", null).optional(),
}).min(1).messages({
  "object.min": "At least one field must be provided to update",
});

// Middleware factory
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
  validateCreateAppointment: validate(createAppointmentSchema),
  validateUpdateAppointment: validate(updateAppointmentSchema),
};
