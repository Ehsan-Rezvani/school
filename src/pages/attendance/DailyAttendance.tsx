import React, { useState } from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { MOCK_STUDENTS } from '@/lib/mock-data';
import { toast } from 'sonner';

export default function DailyAttendance() {
  const [selectedGrade, setSelectedGrade] = useState<string>('Grade 10');
  const [selectedSection, setSelectedSection] = useState<string>('A');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState<Record<string, string>>({});

  const students = MOCK_STUDENTS.filter(s => s.grade === selectedGrade && s.section === selectedSection);

  const handleMarkAll = (status: string) => {
    const newAttendance: Record<string, string> = {};
    students.forEach(s => {
      newAttendance[s.id] = status;
    });
    setAttendance(newAttendance);
  };

  const handleStatusChange = (studentId: string, status: string) => {
    setAttendance(prev => ({ ...prev, [studentId]: status }));
  };

  const handleSubmit = () => {
    toast.success('Attendance saved successfully');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Present': return 'bg-success text-success-foreground hover:bg-success/90';
      case 'Absent': return 'bg-destructive text-destructive-foreground hover:bg-destructive/90';
      case 'Late': return 'bg-warning text-warning-foreground hover:bg-warning/90';
      case 'Excused': return 'bg-info text-info-foreground hover:bg-info/90';
      default: return 'bg-muted text-muted-foreground hover:bg-muted/80';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader 
        title="Daily Attendance" 
        description="Mark and manage daily attendance for students."
      />

      <Card className="border-border shadow-sm">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="space-y-2 flex-1">
              <label className="text-sm font-medium">Date</label>
              <input 
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="flex h-9 w-full rounded-sm border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
            </div>
            <div className="space-y-2 flex-1">
              <label className="text-sm font-medium">Grade</label>
              <Select value={selectedGrade} onValueChange={setSelectedGrade}>
                <SelectTrigger className="rounded-sm">
                  <SelectValue placeholder="Select Grade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Grade 9">Grade 9</SelectItem>
                  <SelectItem value="Grade 10">Grade 10</SelectItem>
                  <SelectItem value="Grade 11">Grade 11</SelectItem>
                  <SelectItem value="Grade 12">Grade 12</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 flex-1">
              <label className="text-sm font-medium">Section</label>
              <Select value={selectedSection} onValueChange={setSelectedSection}>
                <SelectTrigger className="rounded-sm">
                  <SelectValue placeholder="Select Section" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A">Section A</SelectItem>
                  <SelectItem value="B">Section B</SelectItem>
                  <SelectItem value="C">Section C</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button className="rounded-sm w-full md:w-auto" type="button" onClick={() => console.log('load')}>Load Students</Button>
            </div>
          </div>

          {students.length > 0 && (
            <div className="space-y-4">
              <div className="flex justify-end gap-2">
                <Button variant="outline" size="sm" onClick={() => handleMarkAll('Present')} className="rounded-sm" type="button">Mark All Present</Button>
                <Button variant="outline" size="sm" onClick={() => handleMarkAll('Absent')} className="rounded-sm" type="button">Mark All Absent</Button>
              </div>

              <div className="rounded-md border border-border overflow-hidden">
                <div className="w-full max-w-full overflow-x-auto">
                  <Table className="[&>div]:max-w-full min-w-max">
                    <TableHeader className="bg-muted/50">
                      <TableRow>
                        <TableHead className="w-16 h-10">Roll No</TableHead>
                        <TableHead className="h-10">Student Name</TableHead>
                        <TableHead className="h-10 text-center w-64">Attendance Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {students.map((student, idx) => (
                        <TableRow key={student.id}>
                          <TableCell className="py-3 whitespace-nowrap">{idx + 1}</TableCell>
                          <TableCell className="py-3 whitespace-nowrap font-medium">{student.name}</TableCell>
                          <TableCell className="py-3 whitespace-nowrap text-center">
                            <div className="flex items-center justify-center gap-1 sm:gap-2">
                              {['Present', 'Absent', 'Late', 'Excused'].map(status => (
                                <button
                                  key={status}
                                  onClick={() => handleStatusChange(student.id, status)}
                                  className={`px-2 py-1 text-xs font-semibold rounded-sm transition-colors ${
                                    attendance[student.id] === status 
                                      ? getStatusColor(status) 
                                      : 'bg-muted/50 text-muted-foreground hover:bg-muted'
                                  }`}
                                  type="button"
                                >
                                  {status.charAt(0)}<span className="hidden sm:inline">{status.slice(1)}</span>
                                </button>
                              ))}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
              
              <div className="flex justify-end mt-4">
                <Button onClick={handleSubmit} className="rounded-sm" type="button">Save Attendance</Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
