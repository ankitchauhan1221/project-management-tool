import React, { useState } from "react";

interface TaskFormProps {
    initial?: { title?: string; description?: string; status?: string; dueDate?: string };
    onSubmit: (data: { title: string; description: string; status: string; dueDate: string }) => void;
    submitLabel?: string;
}

const TaskForm: React.FC<TaskFormProps> = ({ initial = {}, onSubmit, submitLabel = "Save" }) => {
    const [title, setTitle] = useState(initial.title || "");
    const [description, setDescription] = useState(initial.description || "");
    const [status, setStatus] = useState(initial.status || "todo");
    const [dueDate, setDueDate] = useState(initial.dueDate || "");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({ title, description, status, dueDate });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block font-medium">Title</label>
                <input
                    className="border rounded px-2 py-1 w-full"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    required
                />
            </div>
            <div>
                <label className="block font-medium">Description</label>
                <textarea
                    className="border rounded px-2 py-1 w-full"
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                />
            </div>
            <div>
                <label className="block font-medium">Status</label>
                <select
                    className="border rounded px-2 py-1 w-full"
                    value={status}
                    onChange={e => setStatus(e.target.value)}
                >
                    <option value="todo">To Do</option>
                    <option value="in-progress">In Progress</option>
                    <option value="done">Done</option>
                </select>
            </div>
            <div>
                <label className="block font-medium">Due Date</label>
                <input
                    type="date"
                    className="border rounded px-2 py-1 w-full"
                    value={dueDate}
                    onChange={e => setDueDate(e.target.value)}
                />
            </div>
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
                {submitLabel}
            </button>
        </form>
    );
};

export default TaskForm;
