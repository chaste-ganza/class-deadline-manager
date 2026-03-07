import "./Board.css";
import TimelineHeader from "./TimelineHeader";
import TaskRow from "./TaskRow";

export default function Board({ loading, days, monthLabels, tasks, onToggleTask }) {
  return (
    <section className="board-shell">
      <div className="board-header">
        <div className="sidebar-title">Tasks</div>

        {days.length > 0 ? <TimelineHeader days={days} monthLabels={monthLabels} /> : null}
      </div>

      {loading ? <p className="empty-state">Loading tasks...</p> : null}

      {!loading && tasks.length === 0 ? <p className="empty-state">No tasks match the current filters.</p> : null}

      {!loading && tasks.length > 0 ? (
        <div className="board-body">
          {tasks.map((task) => (
            <TaskRow key={task.id} task={task} days={days} onToggleTask={onToggleTask} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
