export default function FilterBar({ filter, setFilter, tasks }) {
  const counts = {
    All: tasks.length,
    Pending: tasks.filter((t) => t.status === "Pending").length,
    Completed: tasks.filter((t) => t.status === "Completed").length,
  };

  return (
    <div className="filter-bar">
      {["All", "Pending", "Completed"].map((opt) => (
        <button key={opt} className={`filter-btn ${filter === opt ? "filter-active" : ""}`} onClick={() => setFilter(opt)}>
          {opt} <span className="filter-count">{counts[opt]}</span>
        </button>
      ))}
    </div>
  );
}