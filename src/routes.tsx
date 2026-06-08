import { RouteObject } from 'react-router-dom';
import MainLayout from '@/components/layouts/MainLayout';
import { RouteGuard } from '@/components/common/RouteGuard';

// Auth Pages
import Login from '@/pages/auth/Login';
import ForgotPassword from '@/pages/auth/ForgotPassword';
import ResetPassword from '@/pages/auth/ResetPassword';
import SelectRole from '@/pages/auth/SelectRole';

// Dashboards
import Dashboard from '@/pages/Dashboard';
import ParentDashboard from '@/pages/parent/ParentDashboard';

// Students
import StudentList from '@/pages/students/StudentList';
import StudentProfile from '@/pages/students/StudentProfile';
import StudentRegistration from '@/pages/students/StudentRegistration';

// Teachers
import TeacherList from '@/pages/teachers/TeacherList';
import TeacherProfile from '@/pages/teachers/TeacherProfile';

// Academic & Classes
import { AcademicYears, Grades, Sections, Subjects } from '@/pages/academic/Structure';
import ClassList from '@/pages/classes/ClassList';
import ClassDetails from '@/pages/classes/ClassDetails';

// Attendance & Timetable
import DailyAttendance from '@/pages/attendance/DailyAttendance';
import Timetable from '@/pages/timetable/Timetable';

// Exams & Grading
import Examinations from '@/pages/examinations/Examinations';
import MarksEntry from '@/pages/grading/MarksEntry';
import ReportCards from '@/pages/grading/ReportCards';
import Assignments from '@/pages/assignments/Assignments';

// Other Modules
import Communication from '@/pages/communication/Communication';
import Finance from '@/pages/finance/Finance';
import Library from '@/pages/library/Library';
import Reports from '@/pages/reports/Reports';
import Settings from '@/pages/settings/Settings';

export const routes: RouteObject[] = [
  // Public Routes (Auth)
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/forgot-password',
    element: <ForgotPassword />,
  },
  {
    path: '/reset-password',
    element: <ResetPassword />,
  },
  
  // Protected Role Selection (Authenticated, but no role selected yet)
  {
    path: '/select-role',
    element: <SelectRole />,
  },

  // Main Application (Authenticated & Role Selected)
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: 'dashboard',
        element: <Dashboard />,
      },
      
      // Students
      {
        path: 'students',
        element: <RouteGuard allowedRoles={['School Admin', 'Manager', 'Teacher']}><StudentList /></RouteGuard>,
      },
      {
        path: 'students/register',
        element: <RouteGuard allowedRoles={['School Admin', 'Manager']}><StudentRegistration /></RouteGuard>,
      },
      {
        path: 'students/:id',
        element: <RouteGuard allowedRoles={['School Admin', 'Manager', 'Teacher']}><StudentProfile /></RouteGuard>,
      },

      // Teachers
      {
        path: 'teachers',
        element: <RouteGuard allowedRoles={['School Admin', 'Manager']}><TeacherList /></RouteGuard>,
      },
      {
        path: 'teachers/:id',
        element: <RouteGuard allowedRoles={['School Admin', 'Manager']}><TeacherProfile /></RouteGuard>,
      },

      // Academic Structure
      {
        path: 'academic',
        element: <RouteGuard allowedRoles={['School Admin', 'Manager']}><AcademicYears /></RouteGuard>, // Default academic route
      },
      {
        path: 'academic/years',
        element: <RouteGuard allowedRoles={['School Admin', 'Manager']}><AcademicYears /></RouteGuard>,
      },
      {
        path: 'academic/grades',
        element: <RouteGuard allowedRoles={['School Admin', 'Manager']}><Grades /></RouteGuard>,
      },
      {
        path: 'academic/sections',
        element: <RouteGuard allowedRoles={['School Admin', 'Manager']}><Sections /></RouteGuard>,
      },
      {
        path: 'academic/subjects',
        element: <RouteGuard allowedRoles={['School Admin', 'Manager']}><Subjects /></RouteGuard>,
      },

      // Classes
      {
        path: 'classes',
        element: <RouteGuard allowedRoles={['School Admin', 'Manager', 'Teacher']}><ClassList /></RouteGuard>,
      },
      {
        path: 'classes/:id',
        element: <RouteGuard allowedRoles={['School Admin', 'Manager', 'Teacher']}><ClassDetails /></RouteGuard>,
      },

      // Attendance
      {
        path: 'attendance',
        element: <RouteGuard allowedRoles={['School Admin', 'Manager', 'Teacher']}><DailyAttendance /></RouteGuard>,
      },

      // Timetable
      {
        path: 'timetable',
        element: <Timetable />,
      },

      // Examinations & Grading
      {
        path: 'examinations',
        element: <Examinations />,
      },
      {
        path: 'grading',
        element: <RouteGuard allowedRoles={['School Admin', 'Manager', 'Teacher']}><MarksEntry /></RouteGuard>,
      },
      {
        path: 'grading/report-cards',
        element: <RouteGuard allowedRoles={['School Admin', 'Manager', 'Teacher', 'Parent', 'Student']}><ReportCards /></RouteGuard>,
      },
      
      // Assignments
      {
        path: 'assignments',
        element: <Assignments />,
      },

      // Communication
      {
        path: 'communication',
        element: <Communication />,
      },

      // Finance
      {
        path: 'finance',
        element: <RouteGuard allowedRoles={['School Admin', 'Manager', 'Accountant', 'Parent']}><Finance /></RouteGuard>,
      },

      // Library
      {
        path: 'library',
        element: <RouteGuard allowedRoles={['School Admin', 'Manager', 'Librarian', 'Teacher', 'Student']}><Library /></RouteGuard>,
      },

      // Reports
      {
        path: 'reports',
        element: <RouteGuard allowedRoles={['School Admin', 'Manager', 'Accountant']}><Reports /></RouteGuard>,
      },

      // Settings
      {
        path: 'settings',
        element: <RouteGuard allowedRoles={['School Admin']}><Settings /></RouteGuard>,
      },

      // Profile (Fallback user profile)
      {
        path: 'profile',
        element: <StudentProfile />, // Using student profile as generic profile for now
      },
    ],
  },
];
