import React from "react";
import { Task } from "../types";

interface TaskItemProps {
  task: Task;
  onEdit?: (task: Task) => void;
  onDelete?: (task: Task) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onEdit, onDelete }) => {
  return (
    <div className="bg-white p-3 rounded shadow-sm">
      <div className="flex justify-between">
        <h4 className="font-medium">{task.title}</h4>
        <span className="text-sm">{task.status}</span>
      </div>
      <p className="text-sm text-slate-600">{task.description}</p>
      {task.dueDate && <div className="text-xs mt-2">Due: {new Date(task.dueDate).toLocaleDateString()}</div>}
      <div className="flex gap-2 mt-2">
        {onEdit && (
          <button
            className="text-blue-600 hover:underline text-xs"
            onClick={() => onEdit(task)}
          >
            Edit
          </button>
        )}
        {onDelete && (
          <button
            className="text-red-600 hover:underline text-xs"
            onClick={() => {
              if (window.confirm("Delete this task?")) onDelete(task);
            }}
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default TaskItem;
