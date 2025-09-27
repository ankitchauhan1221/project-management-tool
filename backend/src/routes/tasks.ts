import { Router } from "express";
import { authMiddleware } from "../middleware/auth";
import {
  createTask,
  getTasksForProject,
  updateTask,
  deleteTask
} from "../controllers/taskController";

const router = Router();

router.use(authMiddleware);

router.post("/:projectId", createTask); 
router.get("/:projectId", getTasksForProject);
router.put("/task/:id", updateTask);
router.delete("/task/:id", deleteTask);

export default router;
