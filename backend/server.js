// server.js
import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRoutes from "./Routes/userRoutes.js";
import cors from "cors";
import adminProductRoutes from "./Routes/adminRoutes.js";
import authRoutes from "./Routes/authRoutes.js";
dotenv.config();

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// homes 
console.log("JWT SECRET:", process.env.JWT_SECRET);

app.use("/api/auth", authRoutes);

app.use("/api/users", userRoutes);

app.use("/api/admin/products", adminProductRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));






