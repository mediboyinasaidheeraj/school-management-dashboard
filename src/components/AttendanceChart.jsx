// Pure-CSS bar chart — no chart library needed for a clean summary view.
export default function AttendanceChart({ data }) {
  return (
    <div className="card">
      <h3>Attendance by class — today</h3>
      <p className="muted">Percentage of students present, per section.</p>
      <div className="bars">
        {data.map((d) => (
          <div className="bar-wrap" key={d.className}>
            <div className="bar-val">{d.present}%</div>
            <div className="bar" style={{ height: `${d.present * 1.35}px` }} />
            <div className="bar-lbl">{d.className}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
