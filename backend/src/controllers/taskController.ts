import { Request, Response } from "express";
import Task from "../models/Task";
import Project from "../models/Project";

export const createTask = async (req: Request, res: Response) => {
  const { projectId } = req.params;
  const owner = req.user!._id;
  const project = await Project.findOne({ _id: projectId, owner });
  if (!project) return res.status(404).json({ message: "Project not found" });
  const { title, description, status, dueDate } = req.body;
  const task = await Task.create({ title, description, status, dueDate, project: project._id });
  res.json(task);
};

export const getTasksForProject = async (req: Request, res: Response) => {
  const { projectId } = req.params;
  const owner = req.user!._id;
  const project = await Project.findOne({ _id: projectId, owner });
  if (!project) return res.status(404).json({ message: "Project not found" });
  const { status } = req.query;
  const filter: any = { project: project._id };
  if (status) filter.status = status;
  const tasks = await Task.find(filter).sort({ createdAt: -1 });
  res.json(tasks);
};

export const updateTask = async (req: Request, res: Response) => {
  const { id } = req.params;
  // ensure user owns project
  const task = await Task.findById(id).populate("project");
  if (!task) return res.status(404).json({ message: "Task not found" });
  const project: any = task.project;
  if (!project || String(project.owner) !== String(req.user!._id)) {
    return res.status(403).json({ message: "Forbidden" });
  }
  Object.assign(task, req.body);
  await task.save();
  res.json(task);
};

export const deleteTask = async (req: Request, res: Response) => {
  const { id } = req.params;
  const task = await Task.findById(id).populate("project");
  if (!task) return res.status(404).json({ message: "Task not found" });
  const project: any = task.project;
  if (!project || String(project.owner) !== String(req.user!._id)) {
    return res.status(403).json({ message: "Forbidden" });
  }
  await task.deleteOne();
  res.json({ message: "Deleted" });
};
