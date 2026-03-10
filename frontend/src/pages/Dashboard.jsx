import { useState } from "react";
import { useTasks } from "../hooks/userTasks.js";
import AddTaskForm from "../components/AddTaskForm.jsx";
import TaskList from "../components/TaskList.jsx";
import FilterBar from "../components/FilterBar.jsx";

export default function Dashboard({ user, onLogout }) {
  const { tasks, loading, error, addTask, toggle } = useTasks();
  const [filter, setFilter] = useState("All");

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="nav-brand">
          <span className="brand-icon">✦</span>
          <span>TaskPortal</span>
        </div>
        <div className="nav-right">
          <span className="nav-user">Hi, {user.name}</span>
          <button className="btn-logout" onClick={onLogout}>Sign Out</button>
        </div>
      </nav>

      <main className="dashboard-main">
        <div className="stats-row">
          <StatCard label="Total" value={tasks.length} color="var(--accent)" />
          <StatCard label="Pending" value={tasks.filter((t) => t.status === "Pending").length} color="#f59e0b" />
          <StatCard label="Completed" value={tasks.filter((t) => t.status === "Completed").length} color="#10b981" />
        </div>

        <div className="dashboard-grid">
          <aside className="dashboard-sidebar">
            <AddTaskForm onAdd={addTask} />
          </aside>
          <section className="dashboard-content">
            <div className="content-header">
              <h2>My Tasks</h2>
              <FilterBar filter={filter} setFilter={setFilter} tasks={tasks} />
            </div>
            {error && <div className="error-banner">{error}</div>}
            {loading ? (
              <div className="loading-state">Loading tasks…</div>
            ) : (
              <TaskList tasks={tasks} onToggle={toggle} filter={filter} />
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

function StatCard({ label, value, color }) {
  return (
    <div className="stat-card">
      <span className="stat-value" style={{ color }}>{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}