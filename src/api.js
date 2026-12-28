// Mock REST-style data layer.
// Mirrors the Fetch/Axios patterns used against a real backend:
// every call is async, returns parsed data, and can throw on failure.
// Swap the bodies for fetch(`${API_BASE}/students`) to go live.

const delay = (ms = 350) => new Promise((r) => setTimeout(r, ms));

let students = [
  { id: 1, name: 'Aarav Sharma', roll: '10A-01', className: '10-A', gender: 'Male', guardian: 'Rajesh Sharma', phone: '98480 11223', attendance: 96, status: 'Active' },
  { id: 2, name: 'Ananya Reddy', roll: '10A-02', className: '10-A', gender: 'Female', guardian: 'Suresh Reddy', phone: '97031 44556', attendance: 98, status: 'Active' },
  { id: 3, name: 'Vikram Nair', roll: '9B-07', className: '9-B', gender: 'Male', guardian: 'Mohan Nair', phone: '94470 77889', attendance: 88, status: 'Active' },
  { id: 4, name: 'Priya Kulkarni', roll: '9B-11', className: '9-B', gender: 'Female', guardian: 'Anil Kulkarni', phone: '98220 33445', attendance: 94, status: 'Active' },
  { id: 5, name: 'Rohan Mehta', roll: '8C-04', className: '8-C', gender: 'Male', guardian: 'Kiran Mehta', phone: '98901 22334', attendance: 81, status: 'Active' },
  { id: 6, name: 'Sneha Patil', roll: '8C-09', className: '8-C', gender: 'Female', guardian: 'Vijay Patil', phone: '97690 55667', attendance: 92, status: 'Active' },
  { id: 7, name: 'Arjun Varma', roll: '10A-15', className: '10-A', gender: 'Male', guardian: 'Deepak Varma', phone: '93981 66778', attendance: 77, status: 'At risk' },
  { id: 8, name: 'Kavya Iyer', roll: '9B-18', className: '9-B', gender: 'Female', guardian: 'Ramesh Iyer', phone: '98410 88990', attendance: 99, status: 'Active' },
];

export async function fetchStudents() {
  await delay();
  return [...students];
}

export async function createStudent(payload) {
  await delay();
  const student = { id: Date.now(), attendance: 100, status: 'Active', ...payload };
  students = [student, ...students];
  return student;
}

export async function fetchAttendanceByClass() {
  await delay(250);
  return [
    { className: '6-A', present: 92 }, { className: '7-B', present: 95 },
    { className: '8-C', present: 89 }, { className: '9-B', present: 94 },
    { className: '10-A', present: 97 }, { className: '10-B', present: 91 },
  ];
}
