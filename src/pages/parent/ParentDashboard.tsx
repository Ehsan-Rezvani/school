import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { StatCard } from '@/components/common/StatCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Calendar, Activity, CheckSquare } from 'lucide-react';
import { MOCK_STUDENTS } from '@/lib/mock-data';
import { useNavigate } from 'react-router-dom';

export default function ParentDashboard() {
  const navigate = useNavigate();
  const child = MOCK_STUDENTS[0]; // Mocking a specific child for the parent

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader 
        title="Parent Portal" 
        description="Monitor your child's academic progress and activities."
      />

      <div className="flex items-center gap-4 bg-primary/5 p-4 rounded-md border border-primary/20 mb-6">
        <div className="w-12 h-12 rounded-full bg-primary/20 flex flex-col items-center justify-center shrink-0">
          <span className="text-xl font-bold leading-none text-primary">{child.name.charAt(0)}</span>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">{child.name}</h2>
          <p className="text-sm text-muted-foreground">{child.grade} - Section {child.section} | ID: {child.id}</p>
        </div>
        <div className="ml-auto">
          <Button variant="outline" size="sm" className="rounded-sm" type="button" onClick={() => console.log('switch')}>Switch Child</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Current GPA" value={child.gpa} icon={Activity} />
        <StatCard title="Attendance" value={`${child.attendance}%`} icon={CheckSquare} />
        <StatCard title="Pending Assignments" value="2" icon={BookOpen} />
        <StatCard title="Upcoming Exams" value="1" icon={Calendar} />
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
                  <h4 className="text-sm font-semibold">Physics Quiz</h4>
                  <p className="text-xs text-muted-foreground">Oct 10, 2023</p>
                </div>
                <div className="text-lg font-bold text-primary">B+</div>
              </div>
            </div>
            <Button variant="link" className="w-full mt-4 px-0 justify-start" type="button" onClick={() => navigate('/parent/grades')}>View full report card &rarr;</Button>
          </CardContent>
        </Card>

        <Card className="border-border shadow-sm h-full flex flex-col">
          <CardHeader>
            <CardTitle>Fee Status</CardTitle>
          </CardHeader>
          <CardContent className="flex-1">
            <div className="p-4 bg-muted/30 border border-border rounded-sm space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Term 1 Fee</span>
                <span className="font-medium">$5,000</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Paid Amount</span>
                <span className="font-medium text-success">-$5,000</span>
              </div>
              <div className="h-px bg-border my-2"></div>
              <div className="flex justify-between items-center font-bold">
                <span>Outstanding Balance</span>
                <span className="text-success">$0.00</span>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Badge variant="default" className="bg-success text-success-foreground hover:bg-success/90 rounded-sm">Fully Paid</Badge>
            </div>
            <Button variant="link" className="w-full mt-4 px-0 justify-start" type="button" onClick={() => navigate('/finance/fees')}>View fee details &rarr;</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
