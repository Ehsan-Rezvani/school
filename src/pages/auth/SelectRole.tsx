import React from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth, UserRole } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  School, 
  ShieldCheck, 
  Users, 
  BookOpen, 
  GraduationCap, 
  User, 
  Calculator, 
  Library
} from 'lucide-react';
import { MOCK_ROLES } from '@/lib/mock-data';

export default function SelectRole() {
  const { user, switchRole, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  // If user has only one role, automatically select it and redirect
  if (user.roles.length === 1) {
    switchRole(user.roles[0]);
    return <Navigate to="/dashboard" replace />;
  }

  const handleRoleSelect = (role: UserRole) => {
    switchRole(role);
    navigate('/dashboard');
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'Super Admin': return <ShieldCheck className="w-8 h-8" />;
      case 'School Admin': return <School className="w-8 h-8" />;
      case 'Manager': return <Users className="w-8 h-8" />;
      case 'Teacher': return <BookOpen className="w-8 h-8" />;
      case 'Student': return <GraduationCap className="w-8 h-8" />;
      case 'Parent': return <User className="w-8 h-8" />;
      case 'Accountant': return <Calculator className="w-8 h-8" />;
      case 'Librarian': return <Library className="w-8 h-8" />;
      default: return <User className="w-8 h-8" />;
    }
  };

  const getRoleDescription = (role: string) => {
    switch (role) {
      case 'Super Admin': return 'System-wide control and configuration';
      case 'School Admin': return 'Manage daily school operations';
      case 'Manager': return 'Academic planning and staff management';
      case 'Teacher': return 'Manage classes, attendance, and grades';
      case 'Student': return 'View assignments, grades, and timetable';
      case 'Parent': return 'Monitor academic progress and fees';
      case 'Accountant': return 'Manage fee collection and payroll';
      case 'Librarian': return 'Manage book catalog and borrowing';
      default: return 'Access portal';
    }
  };

  // For the mock system, we'll show all roles if the user is a super admin
  // Otherwise, only show their assigned roles
  const displayRoles = user.roles.includes('Super Admin') 
    ? MOCK_ROLES as UserRole[] 
    : user.roles;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-muted/40 p-4 sm:p-8">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-foreground mb-2">Welcome, {user.name}</h1>
          <p className="text-muted-foreground">Please select the role you want to log in as for this session.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayRoles.map((role) => (
            <Card 
              key={role} 
              className="border border-border shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
              onClick={() => handleRoleSelect(role)}
            >
              <CardHeader className="text-center pb-2">
                <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors text-primary">
                  {getRoleIcon(role)}
                </div>
                <CardTitle className="text-lg">{role}</CardTitle>
                <CardDescription className="h-10 mt-2">
                  {getRoleDescription(role)}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-4 pb-6">
                <Button 
                  variant="outline" 
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground rounded-sm transition-colors" 
                  type="button" 
                  onClick={() => {
                    switchRole(role);
                    navigate('/');
                  }}
                >
                  Continue as {role}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Button variant="ghost" onClick={() => navigate('/login')} className="text-muted-foreground" type="button">
            Sign out
          </Button>
        </div>
      </div>
    </div>
  );
}
