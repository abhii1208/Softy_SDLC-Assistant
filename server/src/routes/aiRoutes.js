import express from "express";
import {
  analyzeRequirements,
  estimateCost,
  generateDesign,
  generatePlan,
  projectChat
} from "../controllers/aiController.js";
import { protect } from "../middleware/authMiddleware.js";
import { upload } from "../utils/storage.js";

const router = express.Router();

router.post("/analyze-requirements", protect, upload.single("document"), analyzeRequirements);
router.post("/generate-plan", protect, generatePlan);
router.post("/generate-design", protect, generateDesign);
router.post("/estimate-cost", protect, estimateCost);
router.post("/project/:id/chat", protect, projectChat);

export default router;
