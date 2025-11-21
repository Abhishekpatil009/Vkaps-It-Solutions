import express from "express";
import {
  getAllProducts,
  getByProductId,
} from "../controller/userController.js";

const router = express.Router();

router.get("/products", getAllProducts);
router.get("/productid/:id", getByProductId);

export default router;
