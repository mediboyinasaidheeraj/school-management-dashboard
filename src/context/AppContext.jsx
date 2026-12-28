import { createContext, useContext, useEffect, useState } from 'react';
import { fetchStudents, fetchAttendanceByClass, createStudent } from '../api.js';

// Global app state via Context API — auth (protected-route style),
// students and attendance, loaded through the mock REST layer.
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    Promise.all([fetchStudents(), fetchAttendanceByClass()])
      .then(([s, a]) => { setStudents(s); setAttendance(a); })
      .finally(() => setLoading(false));
  }, [user]);

  const addStudent = async (payload) => {
    const created = await createStudent(payload);
    setStudents((prev) => [created, ...prev]);
    return created;
  };

  const value = {
    user,
    login: (name) => setUser({ name, role: 'Admin' }),
    logout: () => setUser(null),
    students, attendance, loading, addStudent,
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
