import "./TaskRow.css";
import { differenceInDays, formatDate, initials } from "../utils/dateUtils";

export default function TaskRow({ task, days, onToggleTask }) {
  const startOffset = differenceInDays(days[0].key, task.startDate) + 1;
  const duration = differenceInDays(task.startDate, task.dueDate) + 1;

  return (
    <div className="task-row">
      <div className="task-sidebar">
        <div className="owner-line">
          <span className="avatar">{initials(task.owner)}</span>
          <div>
            <strong>{task.owner}</strong>
            <div className="meta-line">{task.subject}</div>
          </div>
        </div>

        <div className="task-title">{task.title}</div>
        <div className="meta-line">
          {formatDate(task.startDate)} to {formatDate(task.dueDate)}
        </div>
      </div>

      <div className="timeline-row" style={{ gridTemplateColumns: `repeat(${days.length}, minmax(36px, 1fr))` }}>
        {days.map((day) => (
          <div key={`${task.id}-${day.key}`} className="timeline-cell" />
        ))}

        <button
          type="button"
          className={`task-bar priority-${task.priority.toLowerCase()} ${
            task.completed ? "is-complete" : ""
          }`}
          style={{ gridColumn: `${startOffset} / span ${duration}` }}
          onClick={() => onToggleTask(task.id)}
          title={`${task.title} (${task.priority})`}
        >
          {task.title}
        </button>
      </div>
    </div>
  );
}
