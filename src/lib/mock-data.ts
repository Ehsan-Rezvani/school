// User Roles & Auth Data
export const MOCK_ROLES = [
  'Super Admin',
  'School Admin',
  'Manager',
  'Teacher',
  'Student',
  'Parent',
  'Accountant',
  'Librarian',
];

export const MOCK_CURRENT_USER = {
  id: 'usr-1',
  name: 'Sarah Jenkins',
  email: 'sarah.jenkins@school.edu',
  avatar: 'https://i.pravatar.cc/150?u=sarah',
  roles: ['Super Admin', 'Teacher', 'Parent'],
  currentRole: 'Super Admin',
};

// Dashboard Stats Data
export const MOCK_DASHBOARD_STATS = {
  totalStudents: 1245,
  totalTeachers: 86,
  totalClasses: 42,
  totalSubjects: 28,
  attendanceRate: 94.5,
  monthlyRevenue: 125000,
  upcomingExams: 12,
  recentActivities: 24
};

// Students Data
export const MOCK_STUDENTS = [
  { id: 'STU001', name: 'Alex Johnson', grade: 'Grade 10', section: 'A', status: 'Active', gender: 'Male', gpa: 3.8, attendance: 98 },
  { id: 'STU002', name: 'Maria Garcia', grade: 'Grade 10', section: 'A', status: 'Active', gender: 'Female', gpa: 3.9, attendance: 95 },
  { id: 'STU003', name: 'James Smith', grade: 'Grade 11', section: 'B', status: 'Active', gender: 'Male', gpa: 3.2, attendance: 88 },
  { id: 'STU004', name: 'Linda Martinez', grade: 'Grade 9', section: 'C', status: 'Active', gender: 'Female', gpa: 4.0, attendance: 100 },
  { id: 'STU005', name: 'Michael Brown', grade: 'Grade 12', section: 'A', status: 'Inactive', gender: 'Male', gpa: 2.8, attendance: 75 },
  { id: 'STU006', name: 'Emily Davis', grade: 'Grade 8', section: 'B', status: 'Active', gender: 'Female', gpa: 3.6, attendance: 92 },
  { id: 'STU007', name: 'David Wilson', grade: 'Grade 10', section: 'C', status: 'Active', gender: 'Male', gpa: 3.4, attendance: 90 },
  { id: 'STU008', name: 'Sarah Moore', grade: 'Grade 11', section: 'A', status: 'Active', gender: 'Female', gpa: 3.7, attendance: 96 },
  { id: 'STU009', name: 'Daniel Taylor', grade: 'Grade 9', section: 'A', status: 'Active', gender: 'Male', gpa: 3.1, attendance: 85 },
  { id: 'STU010', name: 'Jessica Anderson', grade: 'Grade 12', section: 'B', status: 'Active', gender: 'Female', gpa: 3.9, attendance: 97 },
];

// Teachers Data
export const MOCK_TEACHERS = [
  { id: 'TCH001', name: 'Robert Thomas', subject: 'Mathematics', grade: 'High School', status: 'Active', experience: '12 years' },
  { id: 'TCH002', name: 'Jennifer Jackson', subject: 'English Literature', grade: 'Middle School', status: 'Active', experience: '8 years' },
  { id: 'TCH003', name: 'William White', subject: 'Physics', grade: 'High School', status: 'On Leave', experience: '15 years' },
  { id: 'TCH004', name: 'Mary Harris', subject: 'Biology', grade: 'High School', status: 'Active', experience: '5 years' },
  { id: 'TCH005', name: 'Richard Martin', subject: 'History', grade: 'Middle School', status: 'Active', experience: '10 years' },
];

// Classes Data
export const MOCK_CLASSES = [
  { id: 'CLS001', grade: 'Grade 10', section: 'A', classTeacher: 'Robert Thomas', studentCount: 32, room: 'Room 101' },
  { id: 'CLS002', grade: 'Grade 10', section: 'B', classTeacher: 'Jennifer Jackson', studentCount: 30, room: 'Room 102' },
  { id: 'CLS003', grade: 'Grade 11', section: 'A', classTeacher: 'William White', studentCount: 28, room: 'Room 201' },
  { id: 'CLS004', grade: 'Grade 11', section: 'B', classTeacher: 'Mary Harris', studentCount: 29, room: 'Room 202' },
  { id: 'CLS005', grade: 'Grade 12', section: 'A', classTeacher: 'Richard Martin', studentCount: 25, room: 'Room 301' },
];

// Attendance Data
export const MOCK_ATTENDANCE = [
  { date: '2023-10-25', grade: 'Grade 10', section: 'A', present: 30, absent: 2, late: 0, excused: 0 },
  { date: '2023-10-25', grade: 'Grade 10', section: 'B', present: 28, absent: 1, late: 1, excused: 0 },
  { date: '2023-10-25', grade: 'Grade 11', section: 'A', present: 27, absent: 0, late: 0, excused: 1 },
  { date: '2023-10-25', grade: 'Grade 11', section: 'B', present: 25, absent: 3, late: 1, excused: 0 },
  { date: '2023-10-25', grade: 'Grade 12', section: 'A', present: 24, absent: 1, late: 0, excused: 0 },
];

// Finance Data
export const MOCK_FEES = [
  { id: 'FEE001', studentName: 'Alex Johnson', grade: 'Grade 10', totalAmount: 5000, paidAmount: 5000, status: 'Paid', dueDate: '2023-09-01' },
  { id: 'FEE002', studentName: 'Maria Garcia', grade: 'Grade 10', totalAmount: 5000, paidAmount: 2500, status: 'Partial', dueDate: '2023-09-01' },
  { id: 'FEE003', studentName: 'James Smith', grade: 'Grade 11', totalAmount: 5500, paidAmount: 0, status: 'Unpaid', dueDate: '2023-09-01' },
  { id: 'FEE004', studentName: 'Linda Martinez', grade: 'Grade 9', totalAmount: 4500, paidAmount: 4500, status: 'Paid', dueDate: '2023-09-01' },
  { id: 'FEE005', studentName: 'Michael Brown', grade: 'Grade 12', totalAmount: 6000, paidAmount: 3000, status: 'Partial', dueDate: '2023-09-01' },
];

// Library Data
export const MOCK_BOOKS = [
  { id: 'BOK001', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', category: 'Literature', status: 'Available', isbn: '978-0743273565' },
  { id: 'BOK002', title: 'Calculus: Early Transcendentals', author: 'James Stewart', category: 'Mathematics', status: 'Borrowed', isbn: '978-1305480513' },
  { id: 'BOK003', title: 'Biology: The Unity and Diversity of Life', author: 'Cecie Starr', category: 'Science', status: 'Available', isbn: '978-1305073951' },
  { id: 'BOK004', title: 'A People\'s History of the United States', author: 'Howard Zinn', category: 'History', status: 'Overdue', isbn: '978-0062397348' },
  { id: 'BOK005', title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', category: 'Computer Science', status: 'Available', isbn: '978-0262033848' },
];

// Chart Data (Mock)
export const MOCK_STUDENT_GROWTH = [
  { month: 'Jan', students: 1100 },
  { month: 'Feb', students: 1120 },
  { month: 'Mar', students: 1150 },
  { month: 'Apr', students: 1180 },
  { month: 'May', students: 1200 },
  { month: 'Jun', students: 1210 },
  { month: 'Jul', students: 1220 },
  { month: 'Aug', students: 1245 },
];

export const MOCK_REVENUE_STATS = [
  { month: 'Jan', revenue: 95000 },
  { month: 'Feb', revenue: 105000 },
  { month: 'Mar', revenue: 112000 },
  { month: 'Apr', revenue: 108000 },
  { month: 'May', revenue: 115000 },
  { month: 'Jun', revenue: 120000 },
  { month: 'Jul', revenue: 122000 },
  { month: 'Aug', revenue: 125000 },
];
