import express from "express";
import { protect, restrictTo } from "../middleware/authMiddleware.js";
import { getDashboard } from "../controllers/adminController.js";
import { getTips, addTip, editTip, removeTip } from "../controllers/tipController.js";
import { listCategories, addCategory, editCategory, removeCategory } from "../controllers/categoryController.js";
import * as templates from "../controllers/templateController.js";
import { uploadPdf } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";

const router = express.Router();


router.use(protect, restrictTo("admin"));

router.get("/dashboard", getDashboard);

router.get("/tips", getTips);
router.post("/tips", addTip);
router.put("/tips/:id", editTip);
router.delete("/tips/:id", removeTip);

router.get("/categories", listCategories);
router.post("/categories", addCategory);
router.put("/categories/:id", editCategory);
router.delete("/categories/:id", removeCategory);

router.get("/templates", templates.listTemplates);
router.post("/templates", templates.addTemplate);
router.put("/templates/:id", templates.editTemplate);
router.delete("/templates/:id", templates.removeTemplate);
router.put("/templates/:id/pdf", uploadPdf, checkFileSignature, templates.uploadTemplatePdf);
router.delete("/templates/:id/pdf", templates.removeTemplatePdf);
router.get("/templates/:id/pdf", templates.viewTemplatePdf);

export default router;
