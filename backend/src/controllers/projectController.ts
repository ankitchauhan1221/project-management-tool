import { Request, Response } from "express";
import Project from "../models/Project";
import Task from "../models/Task";

export const createProject = async (req: Request, res: Response) => {
  const owner = req.user!._id;
  const { title, description, status } = req.body;
  const project = await Project.create({ title, description, status, owner });
  res.json(project);
};

export const getMyProjects = async (req: Request, res: Response) => {
  const owner = req.user!._id;
  // optional pagination/search: query params page, limit, q
  const { page = 1, limit = 20, q } = req.query as any;
  const filter: any = { owner };
  if (q) filter.title = { $regex: q, $options: "i" };
  const skip = (Number(page) - 1) * Number(limit);
  const projects = await Project.find(filter).skip(skip).limit(Number(limit)).sort({ createdAt: -1 });
  const total = await Project.countDocuments(filter);
  res.json({ data: projects, total });
};

export const getProject = async (req: Request, res: Response) => {
  const { id } = req.params;
  const owner = req.user!._id;
  const project = await Project.findOne({ _id: id, owner });
  if (!project) return res.status(404).json({ message: "Not found" });
  const tasks = await Task.find({ project: project._id });
  res.json({ project, tasks });
};

export const updateProject = async (req: Request, res: Response) => {
  const { id } = req.params;
  const owner = req.user!._id;
  const project = await Project.findOneAndUpdate({ _id: id, owner }, req.body, { new: true });
  if (!project) return res.status(404).json({ message: "Not found" });
  res.json(project);
};

export const deleteProject = async (req: Request, res: Response) => {
  const { id } = req.params;
  const owner = req.user!._id;
  const project = await Project.findOneAndDelete({ _id: id, owner });
  if (!project) return res.status(404).json({ message: "Not found" });
  // optionally delete tasks
  await Task.deleteMany({ project: project._id });
  res.json({ message: "Deleted" });
};
