import "./TimelineHeader.css";

export default function TimelineHeader({ days, monthLabels }) {
  return (
    <div className="timeline-head">
      <div
        className="month-row"
        style={{ gridTemplateColumns: `repeat(${days.length}, minmax(36px, 1fr))` }}
      >
        {monthLabels.map((month) => (
          <div
            key={`${month.label}-${month.start}`}
            className="month-label"
            style={{ gridColumn: `${month.start} / span ${month.span}` }}
          >
            {month.label}
          </div>
        ))}
      </div>

      <div className="day-row" style={{ gridTemplateColumns: `repeat(${days.length}, minmax(36px, 1fr))` }}>
        {days.map((day) => (
          <div key={day.key} className="day-label">
            {day.dayNumber}
          </div>
        ))}
      </div>
    </div>
  );
}
