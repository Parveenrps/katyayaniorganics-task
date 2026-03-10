import { useState, useEffect } from "react";
import { fetchTasks, createTask, toggleTask } from "../utils/api";

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => { loadTasks(); }, []);

  async function loadTasks() {
    try {
      setLoading(true);
      setError("");
      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function addTask(title, description) {
    const newTask = await createTask(title, description);
    setTasks((prev) => [newTask, ...prev]);
  }

  async function toggle(id) {
    // Optimistic update
    setTasks((prev) =>
      prev.map((t) =>
        t._id === id
          ? { ...t, status: t.status === "Pending" ? "Completed" : "Pending" }
          : t
      )
    );
    try {
      const updated = await toggleTask(id);
      setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
    } catch (err) {
      setError(err.message);
      loadTasks(); // rollback
    }
  }

  return { tasks, loading, error, addTask, toggle };
}