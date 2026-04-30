import { Router } from "express";
import { generateImage, listImages } from "../controllers/imageController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/generate-image", requireAuth, generateImage);
router.get("/images", requireAuth, listImages);

export default router;
