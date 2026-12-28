import { useState } from 'react';

const initial = { name: '', roll: '', className: '10-A', gender: 'Female', guardian: '', phone: '' };

export default function AddStudentModal({ onClose, onSubmit }) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 3) e.name = 'Enter the student’s full name.';
    if (!form.roll.trim()) e.roll = 'Roll number is required.';
    if (form.guardian.trim().length < 3) e.guardian = 'Guardian name is required.';
    if (!/^[0-9 ]{10,}$/.test(form.phone.trim())) e.phone = 'Enter a valid phone number.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSaving(true);
    await onSubmit(form);
    setSaving(false);
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Add student">
      <form className="card modal" onSubmit={submit} noValidate>
        <h2>Add student</h2>
        <p className="muted">Validated form — errors show inline before anything is saved.</p>
        <div className="grid2">
          <div className="field"><label>Full name</label>
            <input value={form.name} onChange={set('name')} placeholder="e.g. Meera Joshi" />
            {errors.name && <div className="error">{errors.name}</div>}</div>
          <div className="field"><label>Roll number</label>
            <input value={form.roll} onChange={set('roll')} placeholder="e.g. 10A-21" />
            {errors.roll && <div className="error">{errors.roll}</div>}</div>
          <div className="field"><label>Class</label>
            <select value={form.className} onChange={set('className')}>
              {['8-C', '9-B', '10-A', '10-B'].map((c) => <option key={c}>{c}</option>)}
            </select></div>
          <div className="field"><label>Gender</label>
            <select value={form.gender} onChange={set('gender')}>
              <option>Female</option><option>Male</option>
            </select></div>
          <div className="field"><label>Guardian</label>
            <input value={form.guardian} onChange={set('guardian')} placeholder="Parent / guardian name" />
            {errors.guardian && <div className="error">{errors.guardian}</div>}</div>
          <div className="field"><label>Guardian phone</label>
            <input value={form.phone} onChange={set('phone')} placeholder="98XXX XXXXX" />
            {errors.phone && <div className="error">{errors.phone}</div>}</div>
        </div>
        <div className="row" style={{ justifyContent: 'flex-end' }}>
          <button type="button" className="btn ghost" onClick={onClose}>Cancel</button>
          <button className="btn" disabled={saving}>{saving ? 'Saving…' : 'Save student'}</button>
        </div>
      </form>
    </div>
  );
}
