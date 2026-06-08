import React, { useState } from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { MOCK_STUDENTS } from '@/lib/mock-data';
import { toast } from 'sonner';

export default function MarksEntry() {
  const [selectedExam, setSelectedExam] = useState<string>('Mid-Term');
  const [selectedGrade, setSelectedGrade] = useState<string>('Grade 10');
  const [selectedSection, setSelectedSection] = useState<string>('A');
  const [selectedSubject, setSelectedSubject] = useState<string>('Mathematics');
  const [marks, setMarks] = useState<Record<string, string>>({});

  const students = MOCK_STUDENTS.filter(s => s.grade === selectedGrade && s.section === selectedSection);

  const handleMarkChange = (studentId: string, value: string) => {
    // Only allow numbers and up to 100
    if (value === '' || (/^\d+$/.test(value) && parseInt(value) <= 100)) {
      setMarks(prev => ({ ...prev, [studentId]: value }));
    }
  };

  const calculateGrade = (markStr: string) => {
    if (!markStr) return '-';
    const mark = parseInt(markStr);
    if (mark >= 90) return 'A';
    if (mark >= 80) return 'B';
    if (mark >= 70) return 'C';
    if (mark >= 60) return 'D';
    return 'F';
  };

  const handleSubmit = () => {
    toast.success('Marks saved successfully');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader 
        title="Marks Entry" 
        description="Enter and manage marks for completed examinations."
      />

      <Card className="border-border shadow-sm">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Exam</label>
              <Select value={selectedExam} onValueChange={setSelectedExam}>
                <SelectTrigger className="rounded-sm">
                  <SelectValue placeholder="Select Exam" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Mid-Term">Mid-Term</SelectItem>
                  <SelectItem value="Final">Final</SelectItem>
                  <SelectItem value="Quiz 1">Quiz 1</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Grade</label>
              <Select value={selectedGrade} onValueChange={setSelectedGrade}>
                <SelectTrigger className="rounded-sm">
                  <SelectValue placeholder="Select Grade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Grade 9">Grade 9</SelectItem>
                  <SelectItem value="Grade 10">Grade 10</SelectItem>
                  <SelectItem value="Grade 11">Grade 11</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Section</label>
              <Select value={selectedSection} onValueChange={setSelectedSection}>
                <SelectTrigger className="rounded-sm">
                  <SelectValue placeholder="Select Section" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A">Section A</SelectItem>
                  <SelectItem value="B">Section B</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Subject</label>
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger className="rounded-sm">
                  <SelectValue placeholder="Select Subject" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Mathematics">Mathematics</SelectItem>
                  <SelectItem value="Physics">Physics</SelectItem>
                  <SelectItem value="Chemistry">Chemistry</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex justify-end mb-4">
            <Button className="rounded-sm w-full md:w-auto" type="button" onClick={() => console.log('load')}>Load Students</Button>
          </div>

          {students.length > 0 && (
            <div className="space-y-4">
              <div className="rounded-md border border-border overflow-hidden">
                <div className="w-full max-w-full overflow-x-auto">
                  <Table className="[&>div]:max-w-full min-w-max">
                    <TableHeader className="bg-muted/50">
                      <TableRow>
                        <TableHead className="w-16 h-10">Roll No</TableHead>
                        <TableHead className="h-10">Student Name</TableHead>
                        <TableHead className="w-32 h-10">Marks (out of 100)</TableHead>
                        <TableHead className="w-24 h-10">Grade</TableHead>
                        <TableHead className="h-10">Remarks</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {students.map((student, idx) => {
                        const currentMark = marks[student.id] || '';
                        const currentGrade = calculateGrade(currentMark);
                        return (
                          <TableRow key={student.id}>
                            <TableCell className="py-3 whitespace-nowrap">{idx + 1}</TableCell>
                            <TableCell className="py-3 whitespace-nowrap font-medium">{student.name}</TableCell>
                            <TableCell className="py-3 whitespace-nowrap">
                              <Input 
                                type="text"
                                value={currentMark}
                                onChange={(e) => handleMarkChange(student.id, e.target.value)}
                                className="w-20 rounded-sm text-center"
                                placeholder="--"
                              />
                            </TableCell>
                            <TableCell className="py-3 whitespace-nowrap">
                              <span className={`font-bold ${currentGrade === 'F' ? 'text-destructive' : 'text-primary'}`}>
                                {currentGrade}
                              </span>
                            </TableCell>
                            <TableCell className="py-3 whitespace-nowrap">
                              <Input 
                                type="text"
                                className="w-full min-w-[150px] rounded-sm"
                                placeholder="Optional remark"
                              />
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              </div>
              
              <div className="flex justify-end mt-4">
                <Button onClick={handleSubmit} className="rounded-sm" type="button">Save Marks</Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
