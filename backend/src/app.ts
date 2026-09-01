import express from "express";
import cors from "cors";
import healthRouter from "./routes/health.routes.js";
import productRouter from "./routes/product.routes.js";
import categoryRouter from "./routes/category.routes.js";
import authRouter from "./routes/auth.routes.js";
import cartRouter from "./routes/cart.routes.js";
import orderRouter from "./routes/order.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", healthRouter);
app.use("/products", productRouter);

app.use("/auth", authRouter);

app.use("/categories", categoryRouter);
app.use("/cart", cartRouter);
app.use("/orders", orderRouter);
export default app;