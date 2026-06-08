import React, { useState } from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Printer } from 'lucide-react';
import { MOCK_STUDENTS } from '@/lib/mock-data';

export default function ReportCards() {
  const [selectedStudent, setSelectedStudent] = useState<string>('STU001');
  const [selectedTerm, setSelectedTerm] = useState<string>('Term 1');

  const student = MOCK_STUDENTS.find(s => s.id === selectedStudent) || MOCK_STUDENTS[0];

  const subjects = [
    { name: 'Mathematics', marks: 95, grade: 'A', remarks: 'Excellent performance' },
    { name: 'Physics', marks: 88, grade: 'B+', remarks: 'Good understanding of concepts' },
    { name: 'Chemistry', marks: 92, grade: 'A-', remarks: 'Very consistent' },
    { name: 'English Literature', marks: 85, grade: 'B', remarks: 'Good participation' },
    { name: 'History', marks: 78, grade: 'C+', remarks: 'Needs more focus on dates' },
    { name: 'Physical Education', marks: 98, grade: 'A+', remarks: 'Outstanding' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader 
        title="Report Cards" 
        description="Generate and view student report cards."
      />

      <Card className="border-border shadow-sm print:hidden">
        <CardContent className="p-4 flex flex-col sm:flex-row gap-4">
          <div className="space-y-2 flex-1">
            <label className="text-sm font-medium">Select Student</label>
            <Select value={selectedStudent} onValueChange={setSelectedStudent}>
              <SelectTrigger className="rounded-sm">
                <SelectValue placeholder="Select Student" />
              </SelectTrigger>
              <SelectContent>
                {MOCK_STUDENTS.map(s => (
                  <SelectItem key={s.id} value={s.id}>{s.name} ({s.id})</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2 flex-1">
            <label className="text-sm font-medium">Academic Term</label>
            <Select value={selectedTerm} onValueChange={setSelectedTerm}>
              <SelectTrigger className="rounded-sm">
                <SelectValue placeholder="Select Term" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Term 1">Term 1 (Mid-Term)</SelectItem>
                <SelectItem value="Term 2">Term 2 (Final)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-end gap-2">
            <Button className="rounded-sm w-full sm:w-auto" type="button" onClick={() => console.log('generate')}>Generate</Button>
            <Button variant="outline" className="rounded-sm w-full sm:w-auto" onClick={() => window.print()} type="button">
              <Printer className="mr-2 h-4 w-4" /> Print
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Printable Report Card Area */}
      <div className="bg-card border border-border shadow-sm p-8 max-w-4xl mx-auto mt-8 print:shadow-none print:border-none print:p-0">
        
        {/* Header */}
        <div className="text-center border-b-2 border-primary pb-6 mb-6">
          <h1 className="text-3xl font-bold tracking-tight text-primary uppercase">EduManage Academy</h1>
          <p className="text-muted-foreground mt-1">123 Education Street, Learning District, NY 10001</p>
          <p className="text-sm text-muted-foreground">Phone: +1 (555) 123-4567 | Email: info@edumanage.edu</p>
          
          <h2 className="text-2xl font-bold mt-6 uppercase tracking-widest text-foreground">Academic Report Card</h2>
          <p className="font-medium mt-1">{selectedTerm} • Academic Year 2023-2024</p>
        </div>

        {/* Student Details */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-4 mb-8">
          <div className="flex border-b border-border border-dashed pb-1">
            <span className="font-semibold w-32 shrink-0">Student Name:</span>
            <span className="flex-1">{student.name}</span>
          </div>
          <div className="flex border-b border-border border-dashed pb-1">
            <span className="font-semibold w-32 shrink-0">Roll/ID No:</span>
            <span className="flex-1">{student.id}</span>
          </div>
          <div className="flex border-b border-border border-dashed pb-1">
            <span className="font-semibold w-32 shrink-0">Grade:</span>
            <span className="flex-1">{student.grade}</span>
          </div>
          <div className="flex border-b border-border border-dashed pb-1">
            <span className="font-semibold w-32 shrink-0">Section:</span>
            <span className="flex-1">{student.section}</span>
          </div>
          <div className="flex border-b border-border border-dashed pb-1">
            <span className="font-semibold w-32 shrink-0">Date of Birth:</span>
            <span className="flex-1">May 15, 2008</span>
          </div>
          <div className="flex border-b border-border border-dashed pb-1">
            <span className="font-semibold w-32 shrink-0">Attendance:</span>
            <span className="flex-1">{student.attendance}%</span>
          </div>
        </div>

        {/* Marks Table */}
        <div className="mb-8 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-max">
            <thead>
              <tr className="bg-primary text-primary-foreground">
                <th className="px-4 py-2 border border-primary font-semibold w-12">#</th>
                <th className="px-4 py-2 border border-primary font-semibold">Subjects</th>
                <th className="px-4 py-2 border border-primary font-semibold text-center w-24">Marks</th>
                <th className="px-4 py-2 border border-primary font-semibold text-center w-24">Grade</th>
                <th className="px-4 py-2 border border-primary font-semibold">Teacher's Remarks</th>
              </tr>
            </thead>
            <tbody>
              {subjects.map((sub, i) => (
                <tr key={i} className="even:bg-muted/30">
                  <td className="px-4 py-2 border border-border">{i + 1}</td>
                  <td className="px-4 py-2 border border-border font-medium">{sub.name}</td>
                  <td className="px-4 py-2 border border-border text-center">{sub.marks}</td>
                  <td className="px-4 py-2 border border-border text-center font-bold">{sub.grade}</td>
                  <td className="px-4 py-2 border border-border text-sm italic text-muted-foreground">{sub.remarks}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-muted font-bold border-t-2 border-border">
                <td colSpan={2} className="px-4 py-3 border border-border text-right">Total / Average:</td>
                <td className="px-4 py-3 border border-border text-center">536</td>
                <td className="px-4 py-3 border border-border text-center text-primary text-lg">{student.gpa} GPA</td>
                <td className="px-4 py-3 border border-border"></td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Grading Scale & Signatures */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          <div className="text-sm">
            <h4 className="font-bold underline mb-2">Grading Scale:</h4>
            <div className="grid grid-cols-2 gap-2 text-muted-foreground">
              <span>90 - 100 : A (Excellent)</span>
              <span>80 - 89 : B (Very Good)</span>
              <span>70 - 79 : C (Good)</span>
              <span>60 - 69 : D (Satisfactory)</span>
              <span className="col-span-2">Below 60 : F (Needs Improvement)</span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mt-8 md:mt-0">
            <div className="flex flex-col items-center justify-end">
              <div className="w-full border-b border-foreground h-8 mb-2"></div>
              <span className="text-sm font-medium">Class Teacher</span>
            </div>
            <div className="flex flex-col items-center justify-end">
              <div className="w-full border-b border-foreground h-8 mb-2"></div>
              <span className="text-sm font-medium">Principal</span>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
