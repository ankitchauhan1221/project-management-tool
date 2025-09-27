import React from "react";
import { Project } from "../types";
import { Link } from "react-router-dom";

interface ProjectCardProps {
  project: Project;
  onEdit?: (project: Project) => void;
  onDelete?: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onEdit, onDelete }) => {
  return (
    <div className="bg-white p-4 rounded shadow hover:shadow-md">
      <Link to={`/projects/${project._id}`} className="block">
        <h3 className="font-semibold">{project.title}</h3>
        <p className="text-sm text-slate-600">{project.description}</p>
        <div className="text-xs mt-2">{project.status}</div>
      </Link>
      <div className="flex gap-2 mt-2">
        {onEdit && (
          <button
            className="text-blue-600 hover:underline text-xs"
            onClick={() => onEdit(project)}
          >
            Edit
          </button>
        )}
        {onDelete && (
          <button
            className="text-red-600 hover:underline text-xs"
            onClick={() => {
              if (window.confirm("Delete this project?")) onDelete(project);
            }}
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
