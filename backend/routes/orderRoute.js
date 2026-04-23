const express = require("express");
const router = express.Router();
const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
} = require("../controllers/orderController");
const {
  validateCreateOrder,
  validateUpdateOrder,
} = require("../validators/orderValidator");

// POST   /api/order       → Create order
router.post("/", validateCreateOrder, createOrder);

// GET    /api/order       → Get all orders
router.get("/", getOrders);

// GET    /api/order/:id   → Get single order
router.get("/:id", getOrderById);

// PUT    /api/order/:id   → Update order
router.put("/:id", validateUpdateOrder, updateOrder);

// DELETE /api/order/:id   → Delete order
router.delete("/:id", deleteOrder);

module.exports = router;
