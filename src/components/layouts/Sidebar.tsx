import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth, UserRole } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  Calendar,
  Clock,
  FileText,
  CheckSquare,
  MessageSquare,
  CreditCard,
  Library,
  BarChart,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  School,
} from 'lucide-react';

interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
  roles: UserRole[];
}

const navItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    roles: ['Super Admin', 'School Admin', 'Manager', 'Teacher', 'Student', 'Parent', 'Accountant', 'Librarian'],
  },
  {
    title: 'Students',
    href: '/students',
    icon: GraduationCap,
    roles: ['Super Admin', 'School Admin', 'Manager', 'Teacher'],
  },
  {
    title: 'Teachers',
    href: '/teachers',
    icon: Users,
    roles: ['Super Admin', 'School Admin', 'Manager'],
  },
  {
    title: 'Academic',
    href: '/academic',
    icon: BookOpen,
    roles: ['Super Admin', 'School Admin', 'Manager'],
  },
  {
    title: 'Classes',
    href: '/classes',
    icon: School,
    roles: ['Super Admin', 'School Admin', 'Manager', 'Teacher'],
  },
  {
    title: 'Attendance',
    href: '/attendance',
    icon: CheckSquare,
    roles: ['Super Admin', 'School Admin', 'Manager', 'Teacher', 'Student', 'Parent'],
  },
  {
    title: 'Timetable',
    href: '/timetable',
    icon: Clock,
    roles: ['Super Admin', 'School Admin', 'Manager', 'Teacher', 'Student', 'Parent'],
  },
  {
    title: 'Examinations',
    href: '/examinations',
    icon: Calendar,
    roles: ['Super Admin', 'School Admin', 'Manager', 'Teacher', 'Student', 'Parent'],
  },
  {
    title: 'Marks & Grading',
    href: '/grading',
    icon: FileText,
    roles: ['Super Admin', 'School Admin', 'Manager', 'Teacher'],
  },
  {
    title: 'Assignments',
    href: '/assignments',
    icon: FileText,
    roles: ['Teacher', 'Student', 'Parent'],
  },
  {
    title: 'Communication',
    href: '/communication',
    icon: MessageSquare,
    roles: ['Super Admin', 'School Admin', 'Manager', 'Teacher', 'Student', 'Parent'],
  },
  {
    title: 'Finance',
    href: '/finance',
    icon: CreditCard,
    roles: ['Super Admin', 'School Admin', 'Manager', 'Accountant', 'Parent'],
  },
  {
    title: 'Library',
    href: '/library',
    icon: Library,
    roles: ['Super Admin', 'School Admin', 'Manager', 'Librarian', 'Teacher', 'Student'],
  },
  {
    title: 'Reports',
    href: '/reports',
    icon: BarChart,
    roles: ['Super Admin', 'School Admin', 'Manager', 'Accountant'],
  },
  {
    title: 'Settings',
    href: '/settings',
    icon: Settings,
    roles: ['Super Admin', 'School Admin'],
  },
];

interface SidebarProps {
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
}

export function Sidebar({ isMobileOpen, setIsMobileOpen }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const currentRole = user?.currentRole;
  
  // Filter nav items based on current role
  const filteredNavItems = navItems.filter(item => 
    currentRole ? item.roles.includes(currentRole) || user.roles.includes('Super Admin') : false
  );

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* Mobile overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300 ease-in-out lg:static",
          isCollapsed ? "w-16" : "w-64",
          isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Sidebar Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-sidebar-border shrink-0">
          <div className="flex items-center gap-2 overflow-hidden">
            <School className="h-6 w-6 shrink-0 text-sidebar-primary" />
            {!isCollapsed && (
              <span className="font-semibold text-lg text-sidebar-foreground truncate tracking-tight">
                EduManage
              </span>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="hidden lg:flex shrink-0 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rounded-sm h-8 w-8"
            onClick={() => setIsCollapsed(!isCollapsed)}
          >
            {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>

        {/* Sidebar User Info (Role) */}
        {!isCollapsed && currentRole && (
          <div className="px-4 py-3 border-b border-sidebar-border shrink-0">
            <div className="flex items-center gap-2 bg-sidebar-accent/50 p-2 rounded-sm">
              <div className="w-2 h-2 rounded-full bg-success"></div>
              <span className="text-xs font-medium text-sidebar-foreground truncate">
                {currentRole}
              </span>
            </div>
          </div>
        )}

        {/* Navigation Links */}
        <ScrollArea className="flex-1 py-4">
          <nav className="space-y-1 px-2">
            {filteredNavItems.map((item) => {
              const isActive = location.pathname.startsWith(item.href);
              
              return (
                <NavLink
                  key={item.href}
                  to={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-sm px-3 py-2 transition-colors",
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground font-medium"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    isCollapsed ? "justify-center" : "justify-start"
                  )}
                  title={isCollapsed ? item.title : undefined}
                >
                  <item.icon className={cn("h-4 w-4 shrink-0", isActive ? "text-sidebar-primary-foreground" : "")} />
                  {!isCollapsed && <span className="truncate">{item.title}</span>}
                </NavLink>
              );
            })}
          </nav>
        </ScrollArea>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-sidebar-border shrink-0">
          <Button
            variant="ghost"
            className={cn(
              "w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rounded-sm",
              isCollapsed ? "px-0 justify-center" : "px-3"
            )}
            onClick={handleLogout}
            title={isCollapsed ? "Logout" : undefined}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!isCollapsed && <span className="ml-3">Logout</span>}
          </Button>
        </div>
      </aside>
    </>
  );
}
