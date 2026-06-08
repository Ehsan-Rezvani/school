import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { PageHeader } from '@/components/common/PageHeader';
import { StatCard } from '@/components/common/StatCard';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  GraduationCap, 
  School, 
  BookOpen, 
  CheckSquare, 
  DollarSign, 
  Calendar, 
  Activity,
  ArrowRight
} from 'lucide-react';
import { 
  MOCK_DASHBOARD_STATS, 
  MOCK_STUDENT_GROWTH, 
  MOCK_REVENUE_STATS 
} from '@/lib/mock-data';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';
import ParentDashboard from '@/pages/parent/ParentDashboard';

// Role specific dashboards
const AdminDashboard = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Total Students"
        value={MOCK_DASHBOARD_STATS.totalStudents}
        icon={GraduationCap}
        trend={{ value: 5.2, label: 'vs last month', isPositive: true }}
      />
      <StatCard
        title="Total Teachers"
        value={MOCK_DASHBOARD_STATS.totalTeachers}
        icon={Users}
        trend={{ value: 1.5, label: 'vs last month', isPositive: true }}
      />
      <StatCard
        title="Attendance Rate"
        value={`${MOCK_DASHBOARD_STATS.attendanceRate}%`}
        icon={CheckSquare}
        trend={{ value: 0.5, label: 'vs last month', isPositive: false }}
      />
      <StatCard
        title="Monthly Revenue"
        value={`$${MOCK_DASHBOARD_STATS.monthlyRevenue.toLocaleString()}`}
        icon={DollarSign}
        trend={{ value: 8.4, label: 'vs last month', isPositive: true }}
      />
    </div>

    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="col-span-1 border-border shadow-sm">
        <CardHeader>
          <CardTitle>Student Growth</CardTitle>
          <CardDescription>Total enrolled students over the year</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full min-w-0 overflow-hidden">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MOCK_STUDENT_GROWTH}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
                  itemStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Line
                  type="monotone"
                  dataKey="students"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ r: 4, fill: 'hsl(var(--primary))' }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card className="col-span-1 border-border shadow-sm">
        <CardHeader>
          <CardTitle>Revenue Statistics</CardTitle>
          <CardDescription>Monthly fee collection</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full min-w-0 overflow-hidden">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_REVENUE_STATS}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} tickFormatter={(value) => `$${value/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="hsl(var(--primary))"
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>

    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="border-border shadow-sm h-full flex flex-col">
        <CardHeader>
          <CardTitle>Upcoming Exams</CardTitle>
          <CardDescription>Next 7 days</CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          <div className="space-y-4">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex items-center justify-between p-3 border border-border rounded-sm">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-sm bg-muted flex flex-col items-center justify-center shrink-0">
                    <span className="text-xs font-medium text-muted-foreground uppercase">OCT</span>
                    <span className="text-lg font-bold leading-none text-foreground">{25 + i}</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">Mid-Term Mathematics</h4>
                    <p className="text-xs text-muted-foreground">Grade 10 • 09:00 AM</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="shrink-0 rounded-sm" type="button" onClick={() => console.log('view exam')}>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="border-border shadow-sm h-full flex flex-col">
        <CardHeader>
          <CardTitle>Recent Activities</CardTitle>
          <CardDescription>Latest actions in the system</CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="mt-0.5 relative flex flex-col items-center">
                <div className="h-2 w-2 bg-primary rounded-full z-10 ring-4 ring-background"></div>
                <div className="w-px h-full bg-border absolute top-2"></div>
              </div>
              <div className="pb-4">
                <p className="text-sm font-medium text-foreground">Fee Payment Received</p>
                <p className="text-xs text-muted-foreground mt-0.5">Alex Johnson paid $5000 for Term 1</p>
                <span className="text-xs text-muted-foreground mt-1 inline-block">10 mins ago</span>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="mt-0.5 relative flex flex-col items-center">
                <div className="h-2 w-2 bg-primary rounded-full z-10 ring-4 ring-background"></div>
                <div className="w-px h-full bg-border absolute top-2"></div>
              </div>
              <div className="pb-4">
                <p className="text-sm font-medium text-foreground">New Student Registered</p>
                <p className="text-xs text-muted-foreground mt-0.5">Sarah Smith enrolled in Grade 9</p>
                <span className="text-xs text-muted-foreground mt-1 inline-block">2 hours ago</span>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="mt-0.5 relative flex flex-col items-center">
                <div className="h-2 w-2 bg-muted-foreground rounded-full z-10 ring-4 ring-background"></div>
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">System Backup Completed</p>
                <p className="text-xs text-muted-foreground mt-0.5">Automated daily backup successful</p>
                <span className="text-xs text-muted-foreground mt-1 inline-block">5 hours ago</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
);

const TeacherDashboard = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard title="Assigned Classes" value="5" icon={School} />
      <StatCard title="Total Students" value="145" icon={Users} />
      <StatCard title="Pending Assignments" value="12" icon={BookOpen} />
      <StatCard title="Today's Classes" value="4" icon={Calendar} />
    </div>
    
    <Card className="border-border shadow-sm">
      <CardHeader>
        <CardTitle>Today's Schedule</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center gap-4 p-3 border-l-4 border-l-primary bg-muted/30 rounded-r-sm">
            <div className="w-20 shrink-0 text-sm font-medium text-muted-foreground">08:00 AM</div>
            <div className="flex-1">
              <h4 className="text-sm font-semibold">Grade 10A - Mathematics</h4>
              <p className="text-xs text-muted-foreground">Room 101</p>
            </div>
            <Button size="sm" variant="outline" className="rounded-sm" type="button" onClick={() => console.log('attendance')}>Mark Attendance</Button>
          </div>
          <div className="flex items-center gap-4 p-3 border-l-4 border-l-border rounded-r-sm">
            <div className="w-20 shrink-0 text-sm font-medium text-muted-foreground">09:30 AM</div>
            <div className="flex-1">
              <h4 className="text-sm font-semibold">Grade 10B - Mathematics</h4>
              <p className="text-xs text-muted-foreground">Room 102</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
);

const StudentDashboard = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard title="Current GPA" value="3.8" icon={Activity} />
      <StatCard title="Attendance" value="98%" icon={CheckSquare} />
      <StatCard title="Pending Assignments" value="3" icon={BookOpen} />
      <StatCard title="Upcoming Exams" value="2" icon={Calendar} />
    </div>
    
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="border-border shadow-sm h-full flex flex-col">
        <CardHeader>
          <CardTitle>Recent Grades</CardTitle>
        </CardHeader>
        <CardContent className="flex-1">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 border border-border rounded-sm">
              <div>
                <h4 className="text-sm font-semibold">Mathematics Mid-Term</h4>
                <p className="text-xs text-muted-foreground">Oct 15, 2023</p>
              </div>
              <div className="text-lg font-bold text-success">A</div>
            </div>
            <div className="flex items-center justify-between p-3 border border-border rounded-sm">
              <div>
                <h4 className="text-sm font-semibold">Physics Quiz 2</h4>
                <p className="text-xs text-muted-foreground">Oct 10, 2023</p>
              </div>
              <div className="text-lg font-bold text-primary">B+</div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card className="border-border shadow-sm h-full flex flex-col">
        <CardHeader>
          <CardTitle>To-Do List</CardTitle>
        </CardHeader>
        <CardContent className="flex-1">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <input type="checkbox" className="mt-1" />
              <div>
                <p className="text-sm font-medium">History Essay</p>
                <p className="text-xs text-destructive">Due Today</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <input type="checkbox" className="mt-1" />
              <div>
                <p className="text-sm font-medium">Math Worksheet 5</p>
                <p className="text-xs text-muted-foreground">Due Oct 28</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
);

const AccountantDashboard = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard title="Total Revenue" value="$42,500" icon={DollarSign} trend={{ value: 12, label: 'vs last month', isPositive: true }} />
      <StatCard title="Pending Fees" value="$15,200" icon={Activity} trend={{ value: 5, label: 'vs last month', isPositive: false }} />
      <StatCard title="Collected Today" value="$3,100" icon={CheckSquare} />
      <StatCard title="Outstanding Students" value="45" icon={Users} />
    </div>

    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="col-span-1 border-border shadow-sm">
        <CardHeader>
          <CardTitle>Fee Collection Trends</CardTitle>
          <CardDescription>Monthly revenue overview</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full min-w-0 overflow-hidden">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_REVENUE_STATS}>
                <defs>
                  <linearGradient id="colorRevenueAcc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} tickFormatter={(value) => `$${value/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
                />
                <Area type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorRevenueAcc)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card className="col-span-1 border-border shadow-sm h-full flex flex-col">
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>Latest fee payments</CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          <div className="space-y-4">
            {[1, 2, 3, 4].map((_, i) => (
              <div key={i} className="flex items-center justify-between p-3 border border-border rounded-sm">
                <div>
                  <h4 className="text-sm font-semibold">Alex Johnson</h4>
                  <p className="text-xs text-muted-foreground">Grade 10 - Term 1 Fee</p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-success">+$5,000</div>
                  <div className="text-xs text-muted-foreground">Today, 10:45 AM</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
);

const LibrarianDashboard = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard title="Total Books" value="12,500" icon={BookOpen} trend={{ value: 150, label: 'new this month', isPositive: true }} />
      <StatCard title="Borrowed Books" value="845" icon={Activity} />
      <StatCard title="Overdue Returns" value="32" icon={Calendar} trend={{ value: 5, label: 'vs last week', isPositive: false }} />
      <StatCard title="Active Members" value="450" icon={Users} />
    </div>

    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="border-border shadow-sm h-full flex flex-col">
        <CardHeader>
          <CardTitle>Recent Borrowings</CardTitle>
          <CardDescription>Latest books issued</CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          <div className="space-y-4">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex items-center justify-between p-3 border border-border rounded-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-sm bg-muted flex items-center justify-center">
                    <BookOpen className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold">The Great Gatsby</h4>
                    <p className="text-xs text-muted-foreground">Issued to: Sarah Smith (Grade 11)</p>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">Today</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="border-border shadow-sm h-full flex flex-col">
        <CardHeader>
          <CardTitle>Due for Return</CardTitle>
          <CardDescription>Books needing return today</CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          <div className="space-y-4">
            {[1, 2].map((_, i) => (
              <div key={i} className="flex items-center justify-between p-3 border border-border rounded-sm border-l-4 border-l-destructive">
                <div>
                  <h4 className="text-sm font-semibold">Introduction to Physics</h4>
                  <p className="text-xs text-muted-foreground">Borrowed by: Mike Johnson</p>
                </div>
                <Button size="sm" variant="outline" className="rounded-sm h-8" type="button" onClick={() => console.log('mark return')}>Mark Returned</Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
);

// Fallback Generic Dashboard
const GenericDashboard = ({ role }: { role: string }) => (
  <div className="space-y-6">
    <Card className="border-border shadow-sm">
      <CardHeader>
        <CardTitle>{role} Dashboard</CardTitle>
        <CardDescription>Welcome to your portal.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground text-pretty">
          This is a placeholder dashboard for the {role} role. Select specific modules from the sidebar to perform tasks.
        </p>
      </CardContent>
    </Card>
  </div>
);

export default function Dashboard() {
  const { user } = useAuth();
  const role = user?.currentRole || 'User';

  if (role === 'Parent') {
    return <ParentDashboard />;
  }

  const renderDashboard = () => {
    switch (role) {
      case 'Super Admin':
      case 'School Admin':
      case 'Manager':
        return <AdminDashboard />;
      case 'Teacher':
        return <TeacherDashboard />;
      case 'Student':
        return <StudentDashboard />;
      case 'Accountant':
        return <AccountantDashboard />;
      case 'Librarian':
        return <LibrarianDashboard />;
      default:
        return <GenericDashboard role={role} />;
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <PageHeader 
        title="Dashboard" 
        description={`Welcome back, ${user?.name}. Here is what's happening today.`}
        action={
          <Button variant="default" className="rounded-sm" type="button" onClick={() => console.log('download')}>Download Report</Button>
        }
      />
      {renderDashboard()}
    </div>
  );
}
