const Product = require("../models/Product");
const AppError = require("../utils/AppError");

// @desc    Create a new product
// @route   POST /api/product
exports.createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all products
// @route   GET /api/product
exports.getProducts = async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json({ success: true, count: products.length, data: products });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single product by ID
// @route   GET /api/product/:id
exports.getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return next(new AppError("Product not found", 404));
    }
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
};

// @desc    Update product by ID
// @route   PUT /api/product/:id
exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!product) {
      return next(new AppError("Product not found", 404));
    }
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete product by ID
// @route   DELETE /api/product/:id
exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return next(new AppError("Product not found", 404));
    }
    res.json({ success: true, message: "Product deleted successfully" });
  } catch (err) {
    next(err);
  }
};
