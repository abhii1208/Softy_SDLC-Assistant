import express from "express";
import {
  addProjectStageError,
  exportProjectDocument,
  getProjectById,
  getProjects,
  updateProjectStage
} from "../controllers/projectController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/projects", protect, getProjects);
router.get("/project/:id", protect, getProjectById);
router.put("/project/:id/stage", protect, updateProjectStage);
router.post("/project/:id/stage-error", protect, addProjectStageError);
router.get("/project/:id/export/:type", protect, exportProjectDocument);

export default router;
