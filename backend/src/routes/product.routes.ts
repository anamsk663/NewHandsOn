import { Router } from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/authorize.middleware.js";

const router = Router();

// Anyone can view products.
router.get("/", getProducts);
router.get("/:id", getProductById);

// Only admins can manage products.
router.post("/", authMiddleware, authorize("admin"), createProduct);
router.put("/:id", authMiddleware, authorize("admin"), updateProduct);
router.delete("/:id", authMiddleware, authorize("admin"), deleteProduct);

export default router;
