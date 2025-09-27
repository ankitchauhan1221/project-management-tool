import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";
import { Project, Task } from "../types";
import TaskItem from "../components/TaskItem";
import TaskForm from "../components/TaskForm";

export default function ProjectDetails() {
  const { id } = useParams();
  const [project, setProject] = useState<Project | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [editing, setEditing] = useState<Task | null>(null);

  const fetch = async () => {
    try {
      const res = await api.get(`/projects/${id}`);
      setProject(res.data.project);
      setTasks(res.data.tasks);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetch(); }, [id]);

  const addTask = async () => {
    if (!title) return;
    try {
      await api.post(`/tasks/${id}`, { title });
      setTitle("");
      fetch();
    } catch (err) {
      console.error(err);
    }
  };
  const handleEdit = (task: Task) => setEditing(task);
  const handleDelete = async (task: Task) => {
    try {
      await api.delete(`/tasks/task/${task._id}`);
      fetch();
    } catch (err) {
      alert("Delete failed");
    }
  };
  const handleUpdate = async (data: { title: string; description: string; status: string; dueDate: string }) => {
    if (!editing) return;
    try {
      await api.put(`/tasks/task/${editing._id}`, data);
      setEditing(null);
      fetch();
    } catch (err) {
      alert("Update failed");
    }
  };

  return (
    <div>
      <h2 className="text-xl mb-4">{project?.title}</h2>
      <p className="mb-4">{project?.description}</p>

      {editing ? (
        <div className="mb-4">
          <TaskForm
            initial={{
              title: editing.title,
              description: editing.description || "",
              status: editing.status,
              dueDate: editing.dueDate ? editing.dueDate.slice(0, 10) : ""
            }}
            onSubmit={handleUpdate}
            submitLabel="Update"
          />
          <button className="text-xs text-gray-500 mt-2" onClick={() => setEditing(null)}>Cancel</button>
        </div>
      ) : (
        <div className="mb-4">
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="New task title" className="p-2 border rounded mr-2" />
          <button onClick={addTask} className="bg-green-600 text-white p-2 rounded">Add Task</button>
        </div>
      )}

      <div className="space-y-3">
        {tasks.map(t => (
          <TaskItem
            key={t._id}
            task={t}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}
