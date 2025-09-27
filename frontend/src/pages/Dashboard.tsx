import React, { useEffect, useState } from "react";
import api from "../api";
import ProjectCard from "../components/ProjectCard";
import ProjectForm from "../components/ProjectForm";
import { Project } from "../types";

export default function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [title, setTitle] = useState("");
  const [editing, setEditing] = useState<Project | null>(null);

  const fetchProjects = async () => {
    try {
      const res = await api.get("/projects");
      setProjects(res.data.data || res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const createProject = async () => {
    if (!title) return alert("Title required");
    try {
      await api.post("/projects", { title });
      setTitle("");
      fetchProjects();
    } catch (err: any) {
      alert(err?.response?.data?.message || "Error");
    }
  };

  const handleEdit = (project: Project) => setEditing(project);
  const handleDelete = async (project: Project) => {
    try {
      await api.delete(`/projects/${project._id}`);
      fetchProjects();
    } catch (err) {
      alert("Delete failed");
    }
  };
  const handleUpdate = async (data: { name: string; description: string }) => {
    if (!editing) return;
    try {
      await api.put(`/projects/${editing._id}`, { title: data.name, description: data.description });
      setEditing(null);
      fetchProjects();
    } catch (err) {
      alert("Update failed");
    }
  };

  return (
    <div>
      <h2 className="text-2xl mb-4">Your Projects</h2>

      {editing ? (
        <div className="mb-4">
          <ProjectForm
            initial={{ name: editing.title, description: editing.description || "" }}
            onSubmit={handleUpdate}
            submitLabel="Update"
          />
          <button className="text-xs text-gray-500 mt-2" onClick={() => setEditing(null)}>Cancel</button>
        </div>
      ) : (
        <div className="mb-4 flex gap-2">
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="New project title" className="p-2 border rounded flex-1" />
          <button onClick={createProject} className="bg-sky-600 text-white p-2 rounded">Add</button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map(p => (
          <ProjectCard
            key={p._id}
            project={p}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}
