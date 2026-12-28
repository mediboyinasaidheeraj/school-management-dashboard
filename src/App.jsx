import { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext.jsx';
import Login from './components/Login.jsx';
import StatsCards from './components/StatsCards.jsx';
import AttendanceChart from './components/AttendanceChart.jsx';
import StudentTable from './components/StudentTable.jsx';
import AddStudentModal from './components/AddStudentModal.jsx';

const NAV = [
  { id: 'overview', icon: '📊', label: 'Overview' },
  { id: 'students', icon: '🎓', label: 'Students' },
  { id: 'attendance', icon: '🗓️', label: 'Attendance' },
];

function Dashboard() {
  const { user, logout, students, attendance, loading, addStudent } = useApp();
  const [page, setPage] = useState('overview');
  const [showAdd, setShowAdd] = useState(false);

  if (!user) return <Login />;

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="logo">🏫 Vidya School</div>
        <div className="tag">Management Dashboard</div>
        {NAV.map((n) => (
          <button key={n.id} className={`nav-item ${page === n.id ? 'active' : ''}`}
            onClick={() => setPage(n.id)}>{n.icon} <span>{n.label}</span></button>
        ))}
        <div style={{ marginTop: 'auto' }}>
          <div className="tag">Signed in as {user.name} ({user.role})</div>
          <button className="nav-item" onClick={logout}>⎋ <span>Sign out</span></button>
        </div>
      </aside>

      <main className="main">
        <div className="row" style={{ alignItems: 'center' }}>
          <div className="grow">
            <h1>{NAV.find((n) => n.id === page).label}</h1>
            <p className="muted">Academic year 2026–27 · Hyderabad campus</p>
          </div>
          <button className="btn" onClick={() => setShowAdd(true)}>+ Add student</button>
        </div>

        {loading ? <div className="card">Loading data from API layer…</div> : (
          <>
            {(page === 'overview' || page === 'students') && (
              <StatsCards students={students} attendance={attendance} />
            )}
            {page === 'overview' && (
              <div className="row">
                <div className="grow" style={{ minWidth: 300 }}>
                  <AttendanceChart data={attendance} />
                </div>
              </div>
            )}
            {(page === 'students' || page === 'overview') && (
              <div style={{ marginTop: '1rem' }}><StudentTable students={students} /></div>
            )}
            {page === 'attendance' && <AttendanceChart data={attendance} />}
          </>
        )}
      </main>

      {showAdd && (
        <AddStudentModal onClose={() => setShowAdd(false)} onSubmit={addStudent} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Dashboard />
    </AppProvider>
  );
}
