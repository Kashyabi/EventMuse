import express from "express";
import { protect, restrictTo } from "../middleware/authMiddleware.js";
import { getDashboard } from "../controllers/adminController.js";
import { getTips, addTip, editTip, removeTip } from "../controllers/tipController.js";

const router = express.Router();

// every route below needs a logged-in admin
router.use(protect, restrictTo("admin"));

router.get("/dashboard", getDashboard);

router.get("/tips", getTips);
router.post("/tips", addTip);
router.put("/tips/:id", editTip);
router.delete("/tips/:id", removeTip);

export default router;
