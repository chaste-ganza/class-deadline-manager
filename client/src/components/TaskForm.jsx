import "./TaskForm.css";

export default function TaskForm({ form, submitting, onChange, onSubmit }) {
  return (
    <form className="task-form" onSubmit={onSubmit}>
      <input
        required
        value={form.title}
        onChange={(event) => onChange("title", event.target.value)}
        placeholder="Task title"
      />
      <input
        required
        value={form.subject}
        onChange={(event) => onChange("subject", event.target.value)}
        placeholder="Subject"
      />
      <input
        required
        value={form.owner}
        onChange={(event) => onChange("owner", event.target.value)}
        placeholder="Owner"
      />
      <input
        required
        type="date"
        value={form.startDate}
        onChange={(event) => onChange("startDate", event.target.value)}
      />
      <input
        required
        type="date"
        value={form.dueDate}
        onChange={(event) => onChange("dueDate", event.target.value)}
      />
      <select value={form.priority} onChange={(event) => onChange("priority", event.target.value)}>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>
      <button type="submit" disabled={submitting}>
        {submitting ? "Saving..." : "Save Task"}
      </button>
    </form>
  );
}
