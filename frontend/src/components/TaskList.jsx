export default function TaskList({ tasks, onToggle, filter }) {
  const visible = tasks.filter((t) => {
    if (filter === "Pending") return t.status === "Pending";
    if (filter === "Completed") return t.status === "Completed";
    return true;
  });

  if (visible.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">◎</div>
        <p>No {filter !== "All" ? filter.toLowerCase() + " " : ""}tasks yet.</p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {visible.map((task) => <TaskItem key={task._id} task={task} onToggle={onToggle} />)}
    </ul>
  );
}

function TaskItem({ task, onToggle }) {
  const isCompleted = task.status === "Completed";
  const dateStr = new Date(task.createdAt).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric",
  });

  return (
    <li className={`task-item ${isCompleted ? "task-completed" : ""}`}>
      <button
        className={`task-checkbox ${isCompleted ? "checked" : ""}`}
        onClick={() => onToggle(task._id)}
        title={isCompleted ? "Mark as Pending" : "Mark as Completed"}
      >
        {isCompleted && "✓"}
      </button>
      <div className="task-content">
        <p className="task-title">{task.title}</p>
        {task.description && <p className="task-description">{task.description}</p>}
        <div className="task-meta">
          <span className={`status-badge ${isCompleted ? "badge-done" : "badge-pending"}`}>{task.status}</span>
          <span className="task-date">{dateStr}</span>
        </div>
      </div>
    </li>
  );
}