// Own profile, for both users and the admin.
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { uploadAvatar } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";
import { getProfile, updateProfile, updateAvatar, deleteAvatar } from "../controllers/profileController.js";

const router = express.Router();
router.use(protect);

router.get("/", getProfile);
router.put("/", updateProfile);
router.put("/avatar", uploadAvatar, checkFileSignature, updateAvatar);
router.delete("/avatar", deleteAvatar);

export default router;
