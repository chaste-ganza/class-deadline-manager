import "./FilterBar.css";

export default function FilterBar({
  ownerFilter,
  owners,
  priorityFilter,
  mineOnly,
  onOwnerChange,
  onPriorityChange,
  onMineOnlyChange
}) {
  return (
    <section className="filter-bar">
      <select value={priorityFilter} onChange={(event) => onPriorityChange(event.target.value)}>
        <option>All tasks</option>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <select value={ownerFilter} onChange={(event) => onOwnerChange(event.target.value)}>
        <option>All executors</option>
        {owners.map((owner) => (
          <option key={owner}>{owner}</option>
        ))}
      </select>

      <button type="button" className="today-button">
        Today
      </button>

      <label className="checkbox-row">
        <input type="checkbox" checked={mineOnly} onChange={onMineOnlyChange} />
        My Tasks
      </label>
    </section>
  );
}
