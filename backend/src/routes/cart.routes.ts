import { Router } from "express";
import { addToCart, getCart,updateCartItem, removeFromCart, } from "../controllers/cart.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = Router();

router.post("/items", authMiddleware, addToCart);
router.get("/", authMiddleware, getCart);
router.put("/items/:id", authMiddleware, updateCartItem);
router.delete("/items/:id", authMiddleware, removeFromCart);

export default router;