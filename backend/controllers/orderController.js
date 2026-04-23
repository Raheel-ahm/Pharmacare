const Order = require("../models/Order");
const AppError = require("../utils/AppError");

// @desc    Create a new order
// @route   POST /api/order
exports.createOrder = async (req, res, next) => {
  try {
    const order = await Order.create(req.body);
    res.status(201).json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all orders
// @route   GET /api/order
exports.getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json({ success: true, count: orders.length, data: orders });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single order by ID
// @route   GET /api/order/:id
exports.getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return next(new AppError("Order not found", 404));
    }
    res.json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
};

// @desc    Update order by ID
// @route   PUT /api/order/:id
exports.updateOrder = async (req, res, next) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!order) {
      return next(new AppError("Order not found", 404));
    }
    res.json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete order by ID
// @route   DELETE /api/order/:id
exports.deleteOrder = async (req, res, next) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) {
      return next(new AppError("Order not found", 404));
    }
    res.json({ success: true, message: "Order deleted successfully" });
  } catch (err) {
    next(err);
  }
};
