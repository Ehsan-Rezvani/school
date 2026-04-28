# Requirements Document

## 1. Application Overview

**Application Name**: School Management System Frontend

**Description**: A comprehensive frontend prototype for school management, supporting multiple user roles with dedicated dashboards and functionalities. The system covers student management, teacher management, academic operations, attendance tracking, examinations, finance, library, and communication modules. All data operations use mock data without backend integration.

---

## 2. Users and Usage Scenarios

**Target Users**:
- Super Admin: System-level configuration and oversight
- School Admin: School-wide management and operations
- Manager/Principal: Academic leadership and decision-making
- Teacher: Class management, attendance, grading
- Student: View academic information, assignments, grades
- Parent: Monitor child's academic progress and activities
- Accountant: Financial management and fee tracking
- Librarian: Library resource management

**Core Usage Scenarios**:
- Role-based access to specific functionalities
- Daily attendance recording and monitoring
- Academic performance tracking and reporting
- Fee management and payment tracking
- Communication between stakeholders
- Library resource management

---

## 3. Page Structure and Functionality

### 3.1 Page Hierarchy

```
School Management System
├── Authentication
│   ├── Login
│   ├── Forgot Password
│   ├── Reset Password
│   └── Role Selection
├── Dashboard (Role-specific)
│   ├── Super Admin Dashboard
│   ├── School Admin Dashboard
│   ├── Manager/Principal Dashboard
│   ├── Teacher Dashboard
│   ├── Student Dashboard
│   ├── Parent Dashboard
│   ├── Accountant Dashboard
│   └── Librarian Dashboard
├── Student Management
│   ├── Student List
│   ├── Student Profile
│   └── Student Registration
├── Teacher Management
│   ├── Teacher Directory
│   └── Teacher Profile
├── Academic Structure
│   ├── Academic Years
│   ├── Grades
│   ├── Sections
│   └── Subjects
├── Class Management
│   ├── Class List
│   └── Class Details
├── Attendance
│   ├── Attendance Dashboard
│   ├── Daily Attendance
│   ├── Monthly Attendance
│   └── Attendance Reports
├── Timetable
│   ├── Weekly Timetable
│   ├── Teacher Timetable
│   └── Student Timetable
├── Examination
│   ├── Exam Schedule
│   ├── Exam Details
│   ├── Exam Results
│   └── Result Analytics
├── Marks & Grading
│   ├── Marks Entry
│   ├── Grade Calculator
│   ├── GPA Calculator
│   └── Report Cards
├── Assignment
│   ├── Assignment List
│   ├── Assignment Details
│   ├── Assignment Submission
│   └── Assignment Review
├── Parent Portal
│   ├── Child Dashboard
│   ├── Child Attendance
│   ├── Child Grades
│   ├── Child Assignments
│   └── Notifications
├── Communication
│   ├── Messages
│   ├── Announcements
│   └── Notifications
├── Finance
│   ├── Fee Structure
│   ├── Student Fees
│   ├── Payments
│   └── Financial Reports
├── Library
│   ├── Books
│   ├── Categories
│   ├── Borrowed Books
│   └── Fines
├── Reports
│   ├── Student Reports
│   ├── Attendance Reports
│   ├── Academic Reports
│   └── Financial Reports
└── Settings
    ├── School Information
    ├── User Management
    ├── Roles & Permissions
    ├── Theme Settings
    └── Notification Settings
```

### 3.2 Authentication Pages

#### 3.2.1 Login Page
- Display school logo and system name
- Input fields for username and password
- Login button
- Link to Forgot Password page
- Mock authentication logic to validate credentials

#### 3.2.2 Forgot Password Page
- Input field for email address
- Submit button to trigger password reset flow
- Link back to Login page

#### 3.2.3 Reset Password Page
- Input fields for new password and confirm password
- Submit button to complete password reset
- Password strength indicator

#### 3.2.4 Role Selection Page
- Display available roles for the logged-in user
- Allow user to select a role to proceed to corresponding dashboard

### 3.3 Main Layout Components

#### 3.3.1 Sidebar Navigation
- Display navigation menu items based on selected role
- Collapsible sidebar for mobile view
- Active menu item highlighting

#### 3.3.2 Top Navbar
- Search bar for global search
- Notifications dropdown showing recent notifications
- User profile dropdown with logout option
- Theme toggle for dark mode

#### 3.3.3 Responsive Mobile Menu
- Hamburger menu icon for mobile devices
- Slide-in navigation menu

### 3.4 Dashboard Pages

#### 3.4.1 Admin Dashboard (Super Admin, School Admin, Manager/Principal)
- Display summary widgets:
  + Total Students
  + Total Teachers
  + Total Classes
  + Total Subjects
  + Attendance Rate
  + Monthly Revenue
- Show upcoming exams list
- Display recent activities feed
- Charts:
  + Student Growth (line chart)
  + Attendance Trends (bar chart)
  + Revenue Statistics (area chart)
  + Grade Distribution (pie chart)

#### 3.4.2 Teacher Dashboard
- Display assigned classes and subjects
- Show today's timetable
- List pending assignments for review
- Display attendance summary for assigned classes

#### 3.4.3 Student Dashboard
- Display current academic year and grade
- Show today's timetable
- List upcoming exams
- Display recent grades and assignments
- Show attendance summary

#### 3.4.4 Parent Dashboard
- Display child selection dropdown (if multiple children)
- Show child's attendance summary
- Display recent grades and assignments
- List upcoming parent-teacher meetings

#### 3.4.5 Accountant Dashboard
- Display financial summary widgets:
  + Total Revenue
  + Pending Fees
  + Collected Fees
  + Outstanding Amount
- Show recent payment transactions
- Display fee collection trends chart

#### 3.4.6 Librarian Dashboard
- Display library statistics:
  + Total Books
  + Borrowed Books
  + Available Books
  + Overdue Books
- Show recent borrowing activities
- List books due for return

### 3.5 Student Management Module

#### 3.5.1 Student List Page
- Display students in table format
- Search bar to filter students by name or ID
- Filter options: Grade, Section, Status
- Sort options: Name, ID, Grade
- Pagination controls
- Action buttons: View Profile, Edit, Delete

#### 3.5.2 Student Profile Page
- Tab navigation:
  + Personal Information: Name, ID, Date of Birth, Gender, Contact
  + Parent Information: Parent names, contact details, relationship
  + Academic Records: Grades, subjects, performance history
  + Attendance: Attendance percentage, monthly breakdown
  + Documents: List of uploaded documents
  + Fees: Fee structure, payment history, outstanding amount
- Edit button to modify student information

#### 3.5.3 Student Registration Page
- Multi-step form:
  + Step 1: Personal Information
  + Step 2: Parent Information
  + Step 3: Academic Information
  + Step 4: Document Upload
- Form validation for required fields
- Submit button to register student

### 3.6 Teacher Management Module

#### 3.6.1 Teacher Directory Page
- Display teachers in grid or list view
- Toggle between grid and list views
- Search bar to filter teachers by name or ID
- Filter options: Subject, Grade, Status
- Action buttons: View Profile, Edit, Delete

#### 3.6.2 Teacher Profile Page
- Tab navigation:
  + Personal Info: Name, ID, Contact, Address
  + Qualifications: Education, certifications, experience
  + Assigned Subjects: List of subjects and grades
  + Timetable: Weekly teaching schedule
  + Attendance: Attendance percentage, monthly breakdown
- Edit button to modify teacher information

### 3.7 Academic Structure Module

#### 3.7.1 Academic Years Page
- Display list of academic years
- Create button to add new academic year
- Edit and delete options for each year
- Dialog for creating/editing academic year with start and end dates

#### 3.7.2 Grades Page
- Display list of grades
- Create button to add new grade
- Edit and delete options for each grade
- Dialog for creating/editing grade with name and description

#### 3.7.3 Sections Page
- Display list of sections grouped by grade
- Create button to add new section
- Edit and delete options for each section
- Dialog for creating/editing section with name and capacity

#### 3.7.4 Subjects Page
- Display list of subjects
- Create button to add new subject
- Edit and delete options for each subject
- Dialog for creating/editing subject with name, code, and description

### 3.8 Class Management Module

#### 3.8.1 Class List Page
- Display classes in table format
- Show grade, section, class teacher, student count
- Search and filter options
- Action buttons: View Details, Edit, Delete

#### 3.8.2 Class Details Page
- Display class information: Grade, Section, Class Teacher
- Show list of students enrolled in the class
- Display assigned subjects
- Show attendance summary for the class
- Display performance summary with average grades

### 3.9 Attendance Module

#### 3.9.1 Attendance Dashboard
- Display overall attendance statistics
- Show attendance rate by grade
- Display recent attendance trends chart

#### 3.9.2 Daily Attendance Page
- Select date, grade, and section
- Display student list with attendance marking options: Present, Absent, Late, Excused
- Submit button to save attendance

#### 3.9.3 Monthly Attendance Page
- Select month, grade, and section
- Display calendar view with attendance status for each day
- Show attendance summary for the month

#### 3.9.4 Attendance Reports Page
- Generate attendance reports by date range, grade, section
- Display report in table format
- Show attendance percentage and trends chart

### 3.10 Timetable Module

#### 3.10.1 Weekly Timetable Page
- Display weekly timetable in calendar format
- Show time slots and subjects for each day
- Filter by grade and section

#### 3.10.2 Teacher Timetable Page
- Display teacher's weekly schedule
- Show assigned classes and time slots

#### 3.10.3 Student Timetable Page
- Display student's weekly schedule
- Show subjects and time slots for each day

### 3.11 Examination Module

#### 3.11.1 Exam Schedule Page
- Display list of upcoming exams
- Show exam name, date, time, subject, grade
- Create button to add new exam
- Edit and delete options for each exam

#### 3.11.2 Exam Details Page
- Display exam information: Name, Date, Time, Duration, Subject, Grade
- Show list of students enrolled for the exam
- Display exam instructions

#### 3.11.3 Exam Results Page
- Select exam to view results
- Display student list with marks obtained
- Show pass/fail status

#### 3.11.4 Result Analytics Page
- Display result statistics: Average marks, highest marks, lowest marks
- Show grade distribution chart
- Display subject-wise performance chart

### 3.12 Marks & Grading Module

#### 3.12.1 Marks Entry Page
- Select exam, subject, grade, section
- Display student list with input fields for marks
- Submit button to save marks

#### 3.12.2 Grade Calculator Page
- Input marks for different subjects
- Calculate overall grade based on predefined grading scale
- Display grade and remarks

#### 3.12.3 GPA Calculator Page
- Input grades for different subjects
- Calculate GPA based on credit hours
- Display GPA and grade point average

#### 3.12.4 Report Cards Page
- Select student and academic term
- Display report card with student information, subjects, marks, grades, attendance
- Show overall performance summary

### 3.13 Assignment Module

#### 3.13.1 Assignment List Page
- Display list of assignments
- Show assignment title, subject, due date, status
- Filter by subject, grade, status
- Action buttons: View Details, Edit, Delete

#### 3.13.2 Assignment Details Page
- Display assignment information: Title, Subject, Grade, Due Date, Instructions
- Show list of students with submission status

#### 3.13.3 Assignment Submission Page (Student View)
- Display assignment details
- File upload interface for submitting assignment
- Submit button to complete submission

#### 3.13.4 Assignment Review Page (Teacher View)
- Display submitted assignments
- Show student name, submission date, uploaded files
- Input field for marks and feedback
- Submit button to save review

### 3.14 Parent Portal

#### 3.14.1 Child Dashboard
- Display child's current academic information
- Show recent activities and announcements

#### 3.14.2 Child Attendance Page
- Display child's attendance summary
- Show monthly attendance breakdown

#### 3.14.3 Child Grades Page
- Display child's grades by subject
- Show performance trends chart

#### 3.14.4 Child Assignments Page
- Display list of child's assignments
- Show assignment status and due dates

#### 3.14.5 Notifications Page
- Display notifications related to child's activities
- Show announcements from school

### 3.15 Communication Module

#### 3.15.1 Messages Page
- Display inbox with list of messages
- Show sender, subject, date
- Compose button to send new message
- Message detail view with reply option

#### 3.15.2 Announcements Page
- Display list of announcements
- Show announcement title, date, content
- Create button to post new announcement (admin only)

#### 3.15.3 Notifications Page
- Display list of system notifications
- Show notification type, message, timestamp
- Mark as read option

### 3.16 Finance Module

#### 3.16.1 Fee Structure Page
- Display fee categories and amounts
- Create button to add new fee category
- Edit and delete options for each category

#### 3.16.2 Student Fees Page
- Display list of students with fee status
- Show total fee, paid amount, outstanding amount
- Filter by grade, section, payment status
- Action buttons: View Details, Record Payment

#### 3.16.3 Payments Page
- Display list of payment transactions
- Show student name, amount, payment date, payment method
- Filter by date range, payment status

#### 3.16.4 Financial Reports Page
- Generate financial reports by date range
- Display revenue summary, fee collection trends
- Show outstanding fees by grade

### 3.17 Library Module

#### 3.17.1 Books Page
- Display list of books in grid or list view
- Show book title, author, category, availability status
- Search and filter options
- Action buttons: View Details, Edit, Delete

#### 3.17.2 Categories Page
- Display list of book categories
- Create button to add new category
- Edit and delete options for each category

#### 3.17.3 Borrowed Books Page
- Display list of borrowed books
- Show book title, borrower name, borrow date, due date
- Filter by status: Active, Overdue, Returned
- Action button: Mark as Returned

#### 3.17.4 Fines Page
- Display list of fines for overdue books
- Show borrower name, book title, fine amount, status
- Action button: Mark as Paid

### 3.18 Reports Module

#### 3.18.1 Student Reports Page
- Generate student-wise reports
- Select student and report type: Academic, Attendance, Behavior
- Display report in table format

#### 3.18.2 Attendance Reports Page
- Generate attendance reports by date range, grade, section
- Display attendance statistics and trends

#### 3.18.3 Academic Reports Page
- Generate academic performance reports
- Select grade, section, subject
- Display performance statistics and grade distribution

#### 3.18.4 Financial Reports Page
- Generate financial reports by date range
- Display revenue, expenses, outstanding fees

### 3.19 Settings Module

#### 3.19.1 School Information Page
- Display school details: Name, Address, Contact, Logo
- Edit button to modify school information

#### 3.19.2 User Management Page
- Display list of system users
- Show username, role, status
- Action buttons: Add User, Edit, Delete, Activate/Deactivate

#### 3.19.3 Roles & Permissions Page
- Display list of roles
- Show permissions assigned to each role
- Edit button to modify role permissions

#### 3.19.4 Theme Settings Page
- Toggle between light and dark mode
- Select primary color scheme

#### 3.19.5 Notification Settings Page
- Configure notification preferences
- Enable/disable notification types: Email, SMS, In-app

---

## 4. Business Rules and Logic

### 4.1 Role-Based Access Control
- Each user role has access to specific modules and functionalities
- Navigation menu items are filtered based on the selected role
- Super Admin has access to all modules
- School Admin has access to all modules except system-level settings
- Manager/Principal has access to academic and administrative modules
- Teacher has access to class management, attendance, assignments, grading
- Student has access to personal dashboard, timetable, assignments, grades
- Parent has access to child-related information only
- Accountant has access to finance module
- Librarian has access to library module

### 4.2 Mock Authentication Logic
- Login validates username and password against mock user data
- Successful login redirects to role selection page if user has multiple roles
- Selected role determines dashboard and navigation menu
- Logout clears session and redirects to login page

### 4.3 Attendance Calculation
- Attendance percentage = (Total Present Days / Total Working Days) × 100
- Late status counts as present for percentage calculation
- Excused status counts as present for percentage calculation

### 4.4 Grade Calculation
- Grades are assigned based on marks obtained and predefined grading scale
- Example grading scale: A (90-100), B (80-89), C (70-79), D (60-69), F (0-59)

### 4.5 GPA Calculation
- GPA = Sum of (Grade Points × Credit Hours) / Total Credit Hours
- Grade points: A=4.0, B=3.0, C=2.0, D=1.0, F=0.0

### 4.6 Fee Calculation
- Total Fee = Sum of all fee categories assigned to student
- Outstanding Amount = Total Fee - Paid Amount
- Payment status: Paid (Outstanding = 0), Partial (0 < Outstanding < Total), Unpaid (Outstanding = Total)

### 4.7 Library Fine Calculation
- Fine is calculated for overdue books
- Fine Amount = Number of Overdue Days × Daily Fine Rate
- Overdue Days = Current Date - Due Date

### 4.8 Data Filtering and Sorting
- All list pages support search, filter, and sort operations
- Filters are applied cumulatively
- Sorting can be ascending or descending

---

## 5. Exception and Boundary Conditions

| Scenario | Handling |
|----------|----------|
| Invalid login credentials | Display error message: Invalid username or password |
| Empty search results | Display empty state message: No results found |
| No data available | Display empty state with illustration and message |
| Form validation errors | Highlight invalid fields with error messages |
| File upload exceeds limit | Display error message (limit not specified, show generic message) |
| Network error (simulated) | Display error state with retry option |
| Loading data | Display loading spinner or skeleton screen |
| Duplicate entry | Display error message: Record already exists |
| Delete confirmation | Show confirmation dialog before deleting |
| Unsaved changes | Show warning dialog when navigating away |
| No permission to access page | Redirect to dashboard with error message |
| Invalid date range | Display error message: End date must be after start date |
| Marks exceed maximum | Display error message: Marks cannot exceed maximum value |
| Overdue assignment submission | Display warning message but allow submission |

---

## 6. Acceptance Criteria

1. User logs in with valid credentials and selects a role
2. User navigates to the dashboard and views role-specific widgets and charts
3. User accesses a module (e.g., Student Management) from the navigation menu
4. User performs a core action (e.g., views student list, filters by grade, opens student profile)
5. User performs a data entry action (e.g., marks daily attendance, enters exam marks)
6. User views generated reports or analytics (e.g., attendance report, result analytics)
7. User switches theme to dark mode and verifies UI changes
8. User logs out and returns to login page

---

## 7. Out of Scope for This Release

- Backend integration and API development
- Database design and implementation
- Real-time data synchronization
- User authentication and authorization using external services
- Email and SMS notification delivery
- Payment gateway integration
- Document storage and management system
- Advanced reporting with export to PDF/Excel
- Mobile application development
- Multi-language support
- Audit logs and activity tracking
- Data backup and recovery mechanisms
- Integration with third-party educational platforms
- Video conferencing for online classes
- Biometric attendance system integration
- Advanced analytics and machine learning features
- Bulk data import/export functionality
- Customizable dashboard widgets
- Role-based workflow automation
- Advanced search with natural language processing