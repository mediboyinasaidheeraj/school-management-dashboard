import { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';

// Protected-route style gate: the dashboard renders only after sign-in.
export default function Login() {
  const { login } = useApp();
  const [name, setName] = useState('Sai Dheeraj');
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (name.trim().length < 3) { setError('Please enter your name to continue.'); return; }
    login(name.trim());
  };

  return (
    <div className="login-wrap">
      <form className="card login-card" onSubmit={submit} noValidate>
        <h1>🏫 Vidya School</h1>
        <p className="muted">School Management Dashboard — staff sign-in (demo, no password needed).</p>
        <div className="field"><label>Your name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} />
          {error && <div className="error">{error}</div>}</div>
        <button className="btn" style={{ width: '100%' }}>Open dashboard</button>
      </form>
    </div>
  );
}
