import { useState } from "react";

export default function AddTaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setSubmitting(true); setError(""); setSuccess(false);
    try {
      await onAdd(title.trim(), description.trim());
      setTitle(""); setDescription("");
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="add-task-card">
      <h2 className="card-title"><span className="title-icon">＋</span> New Task</h2>
      {error && <div className="error-banner">{error}</div>}
      {success && <div className="success-banner">Task added!</div>}
      <form onSubmit={handleSubmit} className="task-form">
        <div className="field">
          <label>Title *</label>
          <input type="text" placeholder="What needs to be done?" value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={120} />
        </div>
        <div className="field">
          <label>Description</label>
          <textarea placeholder="Optional details…" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} />
        </div>
        <button type="submit" className="btn-primary" disabled={submitting || !title.trim()}>
          {submitting ? "Saving…" : "Add Task"}
        </button>
      </form>
    </div>
  );
}