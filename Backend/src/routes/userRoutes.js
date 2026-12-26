import express from "express";
import { protect, restrictTo } from "../middleware/authMiddleware.js";
import { getProfile } from "../controllers/userController.js";
import { listGuests, addGuest, editGuest, removeGuest } from "../controllers/guestController.js";
import { generateVibe, listVibes, saveVibe, renameVibe, removeVibe } from "../controllers/vibeController.js";

const router = express.Router();

router.use(protect, restrictTo("user"));

router.get("/profile", getProfile);

router.get("/guests", listGuests);
router.post("/guests", addGuest);
router.put("/guests/:id", editGuest);
router.delete("/guests/:id", removeGuest);

router.post("/vibes/generate", generateVibe);
router.get("/vibes", listVibes);
router.post("/vibes", saveVibe);
router.put("/vibes/:id", renameVibe);
router.delete("/vibes/:id", removeVibe);

export default router;
