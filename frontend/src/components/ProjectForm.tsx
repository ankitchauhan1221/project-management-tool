import React, { useState } from "react";

interface ProjectFormProps {
    initial?: { name?: string; description?: string };
    onSubmit: (data: { name: string; description: string }) => void;
    submitLabel?: string;
}

const ProjectForm: React.FC<ProjectFormProps> = ({ initial = {}, onSubmit, submitLabel = "Save" }) => {
    const [name, setName] = useState(initial.name || "");
    const [description, setDescription] = useState(initial.description || "");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({ name, description });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block font-medium">Project Name</label>
                <input
                    className="border rounded px-2 py-1 w-full"
                    value={name}
                    onChange={e => setName(e.target.value)}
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
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
                {submitLabel}
            </button>
        </form>
    );
};

export default ProjectForm;
