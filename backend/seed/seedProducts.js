const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
const Product = require("../models/Product");

const products = [
  {
    name: "Paracetamol",
    description: "Pain reliever and fever reducer",
    price: 200,
    category: "Pain Relief",
    image: "/assets/image7.jpg",
    inStock: true,
    stock: 25,
    discount: 10,
  },
  {
    name: "Amoxicillin",
    description: "Antibiotic for bacterial infections",
    price: 450,
    category: "Antibiotics",
    image: "/assets/image8.jpg",
    inStock: true,
    stock: 12,
    discount: 5,
  },
  {
    name: "Cetirizine",
    description: "Allergy relief tablet",
    price: 150,
    category: "Allergy",
    image: "/assets/image9.jpg",
    inStock: true,
    stock: 3,
    discount: 8,
  },
  {
    name: "Ibuprofen",
    description: "Pain relief and anti-inflammatory",
    price: 250,
    category: "Pain Relief",
    image: "/assets/image10.jpg",
    inStock: true,
    stock: 8,
    discount: 10,
  },
  {
    name: "Vitamin D3",
    description: "Bone health and immunity support",
    price: 380,
    category: "Supplements",
    image: "/assets/image11.jpg",
    inStock: true,
    stock: 2,
    discount: 15,
  },
  {
    name: "ORS Pack",
    description: "Rehydration salts for recovery",
    price: 120,
    category: "Essential",
    image: "/assets/image12.jpg",
    inStock: true,
    stock: 30,
    discount: 5,
  },
  {
    name: "Metformin",
    description: "Diabetes medication",
    price: 500,
    category: "Diabetes",
    image: "/assets/image13.jpg",
    inStock: true,
    stock: 4,
    discount: 12,
  },
  {
    name: "Aspirin",
    description: "Blood thinner and pain relief",
    price: 180,
    category: "Pain Relief",
    image: "/assets/image14.jpg",
    inStock: false,
    stock: 0,
    discount: 8,
  },
  {
    name: "Loratadine",
    description: "Allergy relief tablet",
    price: 220,
    category: "Allergy",
    image: "/assets/image15.jpg",
    inStock: true,
    stock: 15,
    discount: 5,
  },
  {
    name: "Cough Syrup",
    description: "Relieves cough and throat irritation",
    price: 300,
    category: "Cough & Cold",
    image: "/assets/image16.jpg",
    inStock: true,
    stock: 6,
    discount: 10,
  },
  {
    name: "Multivitamins",
    description: "Supports overall health",
    price: 400,
    category: "Supplements",
    image: "/assets/image17.jpg",
    inStock: true,
    stock: 1,
    discount: 15,
  },
  {
    name: "Antacid Tablets",
    description: "Relieves acidity and heartburn",
    price: 150,
    category: "Digestive",
    image: "/assets/image18.jpg",
    inStock: true,
    stock: 20,
    discount: 5,
  },
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected for seeding...");

    // Clear existing products
    await Product.deleteMany({});
    console.log("Cleared existing products");

    // Insert seed data
    const inserted = await Product.insertMany(products);
    console.log(`Seeded ${inserted.length} products successfully!`);

    mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error("Seeding failed:", err.message);
    mongoose.connection.close();
    process.exit(1);
  }
};

seedProducts();
