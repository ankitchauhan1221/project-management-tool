import { Router } from "express";
import { authMiddleware } from "../middleware/auth";
import {
  createProject,
  getMyProjects,
  getProject,
  updateProject,
  deleteProject
} from "../controllers/projectController";

const router = Router();

router.use(authMiddleware);

router.post("/", createProject);
router.get("/", getMyProjects);
router.get("/:id", getProject);
router.put("/:id", updateProject);
router.delete("/:id", deleteProject);

export default router;
