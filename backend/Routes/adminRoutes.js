import express from "express";
import {
  getProducts,
  createProduct,
  editProduct,
  deleteProduct,
} from "../controller/adminController.js";

import {
  authMiddleware,
  adminMiddleware,
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/all", authMiddleware, adminMiddleware, getProducts);
router.post("/create", authMiddleware, adminMiddleware, createProduct);
router.put("/edit/:id", authMiddleware, adminMiddleware, editProduct);
router.delete(
  "/delete/:id",
  authMiddleware,
  adminMiddleware,
  deleteProduct
);

export default router;
