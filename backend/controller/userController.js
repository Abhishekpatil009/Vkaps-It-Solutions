// controllers/userController.js

import Product from "../models/productModel.js";
import User from "../models/userModel.js";

export const getAllProducts = async (req, res) => {
  try {
    console.log("it is running");
    const products = await Product.find();
    res.json(products); // <-- returned to frontend
  } catch (err) {
    res.status(500).json({ error: "Server Error" });
  }
};

// routes/homeRoutes.js or wherever your routes are
export const getByProductId = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
