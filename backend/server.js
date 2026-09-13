const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const errorHandler = require("./middleware/errorHandler");

// Route imports
const orderRoutes = require("./routes/orderRoute");
const productRoutes = require("./routes/productRoute");
const authRoutes = require("./routes/authRoute");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/order", orderRoutes);
app.use("/api/product", productRoutes);
app.use("/api/auth", authRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "Pharmacare API is running" });
});

// Serve static assets in production if build folder exists, otherwise root API route
const path = require("path");
const fs = require("fs");
const buildPath = path.join(__dirname, "../build");

if (process.env.NODE_ENV === "production" && fs.existsSync(buildPath)) {
  app.use(express.static(buildPath));
  app.get("/(.*)", (req, res, next) => {
    if (req.originalUrl.startsWith("/api")) {
      return next();
    }
    res.sendFile(path.resolve(buildPath, "index.html"));
  });
} else {
  app.get("/", (req, res) => {
    res.json({ success: true, message: "Pharmacare Backend API is running" });
  });
}

// 404 handler for unknown routes
app.use((req, res, next) => {
  const AppError = require("./utils/AppError");
  next(new AppError(`Route not found: ${req.originalUrl}`, 404));
});

// Centralized error handler (must be last middleware)
app.use(errorHandler);

// Connect to DB and start server
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () =>
    console.log(`Pharmacare backend running on port ${PORT}`)
  );
});
