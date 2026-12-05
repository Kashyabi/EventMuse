import express from "express";
import { protect, restrictTo } from "../middleware/authMiddleware.js";
import { getDashboard } from "../controllers/adminController.js";

const router = express.Router();

router.use(protect, restrictTo("admin"));

router.get("/dashboard", getDashboard);

export default router;
