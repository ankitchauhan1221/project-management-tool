/**
 * Run with: npm run seed
 * Ensure .env MONGO_URI is set or pass MONGO_URI env var
 */
import dotenv from "dotenv";
dotenv.config();

import { connectDB } from "../config/db";
import User from "../models/User";
import Project from "../models/Project";
import Task from "../models/Task";
import bcrypt from "bcrypt";

const run = async () => {
  try {
    const uri = process.env.MONGO_URI;
    await connectDB(uri);
    console.log("Seeding DB...");

    // clear
    await Task.deleteMany({});
    await Project.deleteMany({});
    await User.deleteMany({});

    const passwordHash = await bcrypt.hash("Test@123", 10);
    const user = await User.create({
      email: "test@example.com",
      password: passwordHash,
      name: "Test User"
    });

    const projectsData = [
      { title: "Website Redesign", description: "Redesign main company website", status: "active" },
      { title: "Mobile App MVP", description: "Build MVP for mobile app", status: "active" }
    ];

    for (const p of projectsData) {
      const project = await Project.create({ ...p, owner: user._id });
      const tasks = [
        { title: `${p.title} - Task 1`, description: "Detail 1", status: "todo", dueDate: new Date(Date.now() + 7 * 86400000) },
        { title: `${p.title} - Task 2`, description: "Detail 2", status: "in-progress", dueDate: new Date(Date.now() + 14 * 86400000) },
        { title: `${p.title} - Task 3`, description: "Detail 3", status: "todo", dueDate: new Date(Date.now() + 21 * 86400000) }
      ];
      for (const t of tasks) {
        await Task.create({ ...t, project: project._id });
      }
    }

    console.log("Seed complete. User: test@example.com / Test@123");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

run();
