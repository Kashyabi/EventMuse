import express from "express";
import { protect, restrictTo } from "../middleware/authMiddleware.js";
import { getProfile } from "../controllers/userController.js";

const router = express.Router();

router.use(protect, restrictTo("user"));

router.get("/profile", getProfile);

export default router;
