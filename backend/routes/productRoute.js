const express = require("express");
const router = express.Router();
const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");
const {
  validateCreateProduct,
  validateUpdateProduct,
} = require("../validators/productValidator");

// POST   /api/product       → Create product
router.post("/", validateCreateProduct, createProduct);

// GET    /api/product       → Get all products
router.get("/", getProducts);

// GET    /api/product/:id   → Get single product
router.get("/:id", getProductById);

// PUT    /api/product/:id   → Update product
router.put("/:id", validateUpdateProduct, updateProduct);

// DELETE /api/product/:id   → Delete product
router.delete("/:id", deleteProduct);

module.exports = router;
