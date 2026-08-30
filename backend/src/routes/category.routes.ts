import { Router } from "express";
import {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory,
} from "../controllers/category.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/authorize.middleware.js";

const router = Router();

// Anyone can view categories.
router.get("/", getCategories);

// Only admins can manage categories.
router.post("/", authMiddleware, authorize("admin"), createCategory);
router.put("/:id", authMiddleware, authorize("admin"), updateCategory);
router.delete("/:id", authMiddleware, authorize("admin"), deleteCategory);

export default router;
