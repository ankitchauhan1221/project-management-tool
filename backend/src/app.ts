import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import "express-async-errors";
import authRoutes from "./routes/auth";
import projectsRoutes from "./routes/projects";
import tasksRoutes from "./routes/tasks";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectsRoutes);
app.use("/api/tasks", tasksRoutes);

// basic error handler
app.use((err: any, req: any, res: any, next: any) => {
  console.error(err);
  res.status(500).json({ message: err.message || "Server error" });
});

export default app;
