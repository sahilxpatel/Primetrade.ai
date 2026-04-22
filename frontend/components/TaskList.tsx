"use client";

import { Task } from "../lib/types";

type TaskListProps = {
  tasks: Task[];
  deletingId: string | null;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => Promise<void>;
};

const TaskList = ({ tasks, deletingId, onEdit, onDelete }: TaskListProps) => {
  if (!tasks.length) {
    return <div className="card">No tasks found. Create your first task.</div>;
  }

  return (
    <div className="task-grid">
      {tasks.map((task) => (
        <article key={task.id} className="card task-card">
          <h3>{task.title}</h3>
          <p className="muted">{task.description || "No description"}</p>
          <small>Updated: {new Date(task.updatedAt).toLocaleString()}</small>
          <div className="row">
            <button onClick={() => onEdit(task)} className="ghost">
              Edit
            </button>
            <button onClick={() => onDelete(task.id)} disabled={deletingId === task.id}>
              {deletingId === task.id ? "Deleting..." : "Delete"}
            </button>
          </div>
        </article>
      ))}
    </div>
  );
};

export default TaskList;
