export default function StatsCards({ students, attendance }) {
  const avg = attendance.length
    ? Math.round(attendance.reduce((s, a) => s + a.present, 0) / attendance.length) : 0;
  const atRisk = students.filter((s) => s.attendance < 85).length;
  const stats = [
    { label: 'Total students', value: 1248, sub: 'Across 32 sections' },
    { label: 'Shown in register', value: students.length, sub: 'Loaded via API layer' },
    { label: 'Avg. attendance today', value: `${avg}%`, sub: 'All classes' },
    { label: 'Needs attention', value: atRisk, sub: 'Attendance below 85%' },
  ];
  return (
    <div className="stats">
      {stats.map((s) => (
        <div className="card stat" key={s.label}>
          <div className="lbl">{s.label}</div>
          <div className="num">{s.value}</div>
          <div className="muted">{s.sub}</div>
        </div>
      ))}
    </div>
  );
}
