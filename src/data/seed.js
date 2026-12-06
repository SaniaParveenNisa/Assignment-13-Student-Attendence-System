export const initialStudents = [
  { id: 'STU001', name: 'Aisha Khan', department: 'CSE', semester: '3rd', section: 'A', email: 'aisha@college.com' },
  { id: 'STU002', name: 'Riya Sharma', department: 'ECE', semester: '5th', section: 'B', email: 'riya@college.com' },
  { id: 'STU003', name: 'Arnav Das', department: 'CSE', semester: '3rd', section: 'A', email: 'arnav@college.com' },
  { id: 'STU004', name: 'Sneha Roy', department: 'IT', semester: '5th', section: 'C', email: 'sneha@college.com' },
  { id: 'STU005', name: 'Devansh Mehta', department: 'EEE', semester: '1st', section: 'A', email: 'devansh@college.com' },
  { id: 'STU006', name: 'Mehak Jain', department: 'CSE', semester: '3rd', section: 'A', email: 'mehak@college.com' },
  { id: 'STU007', name: 'Kabir Singh', department: 'ECE', semester: '5th', section: 'B', email: 'kabir@college.com' },
  { id: 'STU008', name: 'Ananya Das', department: 'IT', semester: '3rd', section: 'B', email: 'ananya@college.com' },
  { id: 'STU009', name: 'Ishita Paul', department: 'CSE', semester: '1st', section: 'A', email: 'ishita@college.com' },
  { id: 'STU010', name: 'Rahul Bose', department: 'EEE', semester: '5th', section: 'C', email: 'rahul@college.com' },
  { id: 'STU011', name: 'Tanya Gupta', department: 'CSE', semester: '3rd', section: 'A', email: 'tanya@college.com' },
  { id: 'STU012', name: 'Aditya Sen', department: 'ECE', semester: '5th', section: 'B', email: 'aditya@college.com' }
]

export const subjects = ['Data Structures', 'DBMS', 'Web Technology', 'Computer Networks', 'Mathematics']
export const demoAttendance = [
  ['STU001','Data Structures','2026-12-01','P'],['STU002','Data Structures','2026-12-01','A'],
  ['STU003','Data Structures','2026-12-01','P'],['STU004','Data Structures','2026-12-01','PL'],
  ['STU005','Data Structures','2026-12-01','E'],['STU006','Data Structures','2026-12-01','P'],
  ['STU007','DBMS','2026-12-02','P'],['STU008','DBMS','2026-12-02','P'],
  ['STU009','DBMS','2026-12-02','A'],['STU010','DBMS','2026-12-02','P'],
  ['STU011','Web Technology','2026-12-03','P'],['STU012','Web Technology','2026-12-03','P'],
  ['STU001','DBMS','2026-12-04','P'],['STU002','DBMS','2026-12-04','A'],
  ['STU003','DBMS','2026-12-04','P'],['STU004','DBMS','2026-12-04','P'],
  ['STU005','DBMS','2026-12-04','P'],['STU006','DBMS','2026-12-04','A']
].map(([studentId,subject,date,status],i)=>({id:`ATT${i+1}`,studentId,subject,date,status,semester:'3rd',section:'A'}))
