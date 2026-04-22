"use client";

import { AxiosError } from "axios";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import TaskForm from "../../components/TaskForm";
import TaskList from "../../components/TaskList";
import { clearSession, getStoredUser, persistSession } from "../../lib/auth";
import { Task, User } from "../../lib/types";
import { logout } from "../../services/auth";
import { createTask, deleteTask, fetchTasks, updateTask } from "../../services/tasks";
import { getMe } from "../../services/users";

const parseError = (errorObject: unknown) => {
  const typedError = errorObject as AxiosError<{ message?: string }>;
  return typedError.response?.data?.message || "Unexpected error";
};

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(6);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  useEffect(() => {
    const storedUser = getStoredUser<User>();
    if (storedUser) {
      setUser(storedUser);
    }

    const syncSession = async () => {
      try {
        const currentUser = await getMe();
        setUser(currentUser);
        persistSession(currentUser);
      } catch (_error) {
        clearSession();
        router.push("/login");
      }
    };

    syncSession();
  }, [router]);

  const loadTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchTasks(page, limit, search);
      setTasks(response.tasks);
      setTotalPages(response.meta.totalPages || 1);
    } catch (errorObject) {
      setError(parseError(errorObject));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      loadTasks();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, page, search]);

  const handleCreate = async (payload: { title: string; description?: string }) => {
    setSaving(true);
    setMessage(null);
    setError(null);

    try {
      await createTask(payload);
      setMessage("Task created successfully");
      await loadTasks();
    } catch (errorObject) {
      setError(parseError(errorObject));
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async (payload: { title: string; description?: string }) => {
    if (!editingTask) {
      return;
    }

    setSaving(true);
    setMessage(null);
    setError(null);

    try {
      await updateTask(editingTask.id, payload);
      setEditingTask(null);
      setMessage("Task updated successfully");
      await loadTasks();
    } catch (errorObject) {
      setError(parseError(errorObject));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    setMessage(null);
    setError(null);
    try {
      await deleteTask(id);
      setMessage("Task deleted successfully");
      await loadTasks();
    } catch (errorObject) {
      setError(parseError(errorObject));
    } finally {
      setDeletingId(null);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      clearSession();
      router.push("/login");
    }
  };

  return (
    <main className="shell dashboard-page">
      <header className="dashboard-header card">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">Signed in as {user ? `${user.name} | ${user.email} (${user.role})` : "..."}</p>
        </div>
        <button className="ghost" onClick={handleLogout}>
          Logout
        </button>
      </header>

      {message ? <p className="alert success">{message}</p> : null}
      {error ? <p className="alert error">{error}</p> : null}

      <section className="dashboard-content">
        <div className="stack">
          <TaskForm
            loading={saving}
            onSubmit={editingTask ? handleUpdate : handleCreate}
            initialTitle={editingTask?.title}
            initialDescription={editingTask?.description || ""}
            submitLabel={editingTask ? "Update Task" : "Create Task"}
            onCancel={editingTask ? () => setEditingTask(null) : undefined}
          />
          <div className="card search-bar">
            <label htmlFor="search">Search tasks</label>
            <input
              id="search"
              placeholder="Search by title or description"
              value={search}
              onChange={(e) => {
                setPage(1);
                setSearch(e.target.value);
              }}
            />
          </div>
        </div>

        <section className="stack">
          {loading ? <div className="card">Loading tasks...</div> : null}
          {!loading ? (
            <TaskList tasks={tasks} deletingId={deletingId} onEdit={setEditingTask} onDelete={handleDelete} />
          ) : null}
          <div className="row pagination">
            <button disabled={page <= 1} onClick={() => setPage((current) => current - 1)}>
              Previous
            </button>
            <span className="muted">
              Page {page} / {totalPages}
            </span>
            <button disabled={page >= totalPages} onClick={() => setPage((current) => current + 1)}>
              Next
            </button>
          </div>
        </section>
      </section>
    </main>
  );
}
