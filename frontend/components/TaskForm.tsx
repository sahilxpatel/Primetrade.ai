"use client";

import { FormEvent, useEffect, useState } from "react";

type TaskFormProps = {
  loading: boolean;
  initialTitle?: string;
  initialDescription?: string;
  submitLabel?: string;
  onSubmit: (payload: { title: string; description?: string }) => Promise<void>;
  onCancel?: () => void;
};

const TaskForm = ({
  loading,
  initialTitle = "",
  initialDescription = "",
  submitLabel = "Save Task",
  onSubmit,
  onCancel
}: TaskFormProps) => {
  const [title, setTitle] = useState(initialTitle);
  const [description, setDescription] = useState(initialDescription);

  useEffect(() => {
    setTitle(initialTitle);
    setDescription(initialDescription);
  }, [initialTitle, initialDescription]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    await onSubmit({
      title,
      description: description || undefined
    });

    if (!initialTitle) {
      setTitle("");
      setDescription("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card task-form">
      <h2>{initialTitle ? "Edit Task" : "Create New Task"}</h2>
      <label htmlFor="title">Title</label>
      <input
        id="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        maxLength={120}
        placeholder="Write a clear title"
      />

      <label htmlFor="description">Description</label>
      <textarea
        id="description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        maxLength={1000}
        placeholder="Optional details"
      />

      <div className="row">
        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : submitLabel}
        </button>
        {onCancel ? (
          <button type="button" className="ghost" onClick={onCancel}>
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
};

export default TaskForm;
