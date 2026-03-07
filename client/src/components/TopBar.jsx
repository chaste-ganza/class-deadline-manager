import "./TopBar.css";

export default function TopBar({ onToggleForm }) {
  return (
    <header className="topbar">
      <div className="brand-block">
        <strong>WorkDone</strong>
        <span>Class planner</span>
      </div>

      <div className="toolbar-actions">
        <button type="button" className="icon-button">
          List
        </button>
        <button type="button" className="icon-button is-active">
          Timeline
        </button>
        <button type="button" className="primary-button" onClick={onToggleForm}>
          + New Task
        </button>
      </div>

      <div className="profile-badge">CL</div>
    </header>
  );
}
