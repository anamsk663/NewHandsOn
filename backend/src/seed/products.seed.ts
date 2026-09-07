import "dotenv/config";
import mongoose from "mongoose";
import Product from "../models/product.model.js";
import Category from "../models/category.model.js";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI is not defined");
}

const categories = [
  {
    name: "Home",
    description: "Useful and stylish products for everyday home living.",
  },
  {
    name: "Kitchen",
    description: "Practical products for cooking, storing and organizing.",
  },
  {
    name: "Work & Study",
    description: "Products designed for comfortable work and study.",
  },
  {
    name: "Organization",
    description: "Smart storage and organization solutions.",
  },
];

const products = [
  {
    name: "Premium Laundry Hamper Set",
    description: "A stylish and practical laundry hamper set for everyday use.",
    price: 1499,
    categoryName: "Home",
    image: "laundry-hamper.jpg",
    stock: 20,
  },
  {
    name: "Premium Glass Storage Box Set (3-Piece)",
    description: "Elegant glass storage containers for organized kitchen storage.",
    price: 1899,
    categoryName: "Kitchen",
    image: "glass-storage-set.jpg",
    stock: 20,
  },
  {
    name: "Ribbed Glass Tumbler with Bamboo Lid",
    description: "A stylish ribbed glass tumbler with a reusable bamboo lid.",
    price: 599,
    categoryName: "Kitchen",
    image: "glass-tumbler-straw.jpg",
    stock: 25,
  },
  {
    name: "Stainless Steel Oil & Vinegar Dispenser (Pair)",
    description: "A clean and convenient dispenser set for oil and vinegar.",
    price: 899,
    categoryName: "Kitchen",
    image: "oil-dispenser-pair.jpg",
    stock: 20,
  },
  {
    name: "Oval Mesh Fruit & Vegetable Basket",
    description: "A lightweight mesh basket for keeping fruits and vegetables organized.",
    price: 749,
    categoryName: "Kitchen",
    image: "mesh-fruit-basket.jpg",
    stock: 20,
  },
  {
    name: "Diamond-Textured Tissue Box",
    description: "A decorative tissue box designed to complement modern interiors.",
    price: 649,
    categoryName: "Home",
    image: "tissue-box-diamond.jpg",
    stock: 30,
  },
  {
    name: "Smart Sensor Dustbin",
    description: "A modern sensor dustbin for convenient and hygienic disposal.",
    price: 1999,
    categoryName: "Home",
    image: "smart-dustbin.jpg",
    stock: 15,
  },
  {
    name: "Two-Tier Wire Fruit Basket",
    description: "A two-tier basket that provides convenient kitchen storage.",
    price: 1299,
    categoryName: "Kitchen",
    image: "two-tier-wire-basket.jpg",
    stock: 20,
  },
  {
    name: "Heart Spinner Mood Light",
    description: "A decorative heart-shaped mood light for a cozy atmosphere.",
    price: 899,
    categoryName: "Home",
    image: "heart-night-light.jpg",
    stock: 20,
  },
  {
    name: "Foldable Study Table — Blush Pink",
    description: "A compact foldable study table designed for comfortable everyday use.",
    price: 1499,
    categoryName: "Work & Study",
    image: "foldable-study-table-pink.jpg",
    stock: 15,
  },
  {
    name: "Foldable Laptop Table — Wood",
    description: "A portable wooden laptop table for work and study.",
    price: 1699,
    categoryName: "Work & Study",
    image: "foldable-laptop-table-wood.jpg",
    stock: 15,
  },
  {
    name: "Space Redefined Storage Cart",
    description: "A practical storage cart for organizing everyday essentials.",
    price: 3499,
    categoryName: "Organization",
    image: "space-storage-cart.jpg",
    stock: 10,
  },
  {
    name: "Collapsible Fabric Storage Box",
    description: "A foldable fabric box for neat and flexible storage.",
    price: 849,
    categoryName: "Organization",
    image: "fabric-storage-box.jpg",
    stock: 25,
  },
  {
    name: "Modular Wire Rack Collection",
    description: "A modular wire rack system for flexible home organization.",
    price: 1599,
    categoryName: "Organization",
    image: "wire-rack-collection.jpg",
    stock: 15,
  },
  {
    name: "Two-Tier Basket with Handles",
    description: "A versatile two-tier basket with handles for convenient storage.",
    price: 1149,
    categoryName: "Kitchen",
    image: "black-tier-basket.jpg",
    stock: 20,
  },
];

async function seedProducts() {
  try {
    await mongoose.connect(MONGODB_URI);

    console.log("MongoDB connected");

    // Create or reuse categories.
    const categoryMap = new Map<string, mongoose.Types.ObjectId>();

    for (const category of categories) {
      const existingCategory = await Category.findOne({
        name: category.name,
      });

      const savedCategory =
        existingCategory ??
        (await Category.create(category));

      categoryMap.set(category.name, savedCategory._id);
    }

    // Remove current test products.
    await Product.deleteMany({});

    // Create products with real category references.
    const productsToInsert = products.map((product) => ({
      name: product.name,
      description: product.description,
      price: product.price,
      category: categoryMap.get(product.categoryName),
      image: product.image,
      stock: product.stock,
    }));

    await Product.insertMany(productsToInsert);

    console.log(`Seeded ${productsToInsert.length} products successfully`);

    await mongoose.disconnect();

    console.log("MongoDB disconnected");
  } catch (error) {
    console.error("Seed failed:", error);
    process.exit(1);
  }
}

seedProducts();