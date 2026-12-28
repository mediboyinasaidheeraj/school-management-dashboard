import { useMemo, useState } from 'react';

export default function StudentTable({ students }) {
  const [query, setQuery] = useState('');
  const [classFilter, setClassFilter] = useState('All');
  const classes = ['All', ...new Set(students.map((s) => s.className))];

  const visible = useMemo(() => students.filter((s) => {
    const q = query.trim().toLowerCase();
    const matchesQuery = !q || s.name.toLowerCase().includes(q) || s.roll.toLowerCase().includes(q);
    const matchesClass = classFilter === 'All' || s.className === classFilter;
    return matchesQuery && matchesClass;
  }), [students, query, classFilter]);

  return (
    <div className="card">
      <div className="toolbar">
        <div className="field grow">
          <label htmlFor="search">Search students</label>
          <input id="search" placeholder="Name or roll number…" value={query}
            onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="classFilter">Class</label>
          <select id="classFilter" value={classFilter} onChange={(e) => setClassFilter(e.target.value)}>
            {classes.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table>
          <thead><tr>
            <th>Student</th><th>Roll</th><th>Class</th>
            <th className="hide-mobile">Guardian</th><th>Attendance</th><th>Status</th>
          </tr></thead>
          <tbody>
            {visible.map((s) => (
              <tr key={s.id}>
                <td><strong>{s.name}</strong><div className="muted">{s.phone}</div></td>
                <td>{s.roll}</td><td>{s.className}</td>
                <td className="hide-mobile">{s.guardian}</td>
                <td>{s.attendance}%</td>
                <td><span className={`badge ${s.status === 'Active' ? 'green' : 'amber'}`}>{s.status}</span></td>
              </tr>
            ))}
            {visible.length === 0 && (
              <tr><td colSpan="6" className="muted">No students match your search.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
