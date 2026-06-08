import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_CLASSES, MOCK_STUDENTS } from '@/lib/mock-data';
import { Users, BookOpen, CheckSquare, Activity } from 'lucide-react';

export default function ClassDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const classData = MOCK_CLASSES.find(c => c.id === id) || MOCK_CLASSES[0];
  const classStudents = MOCK_STUDENTS.filter(s => s.grade === classData.grade && s.section === classData.section);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-2">
        <Button variant="ghost" onClick={() => navigate('/classes')} className="pl-0 hover:bg-transparent" type="button">
          &larr; Back to Classes
        </Button>
      </div>

      <PageHeader 
        title={`${classData.grade} - Section ${classData.section}`}
        description={`Class Teacher: ${classData.classTeacher} | Room: ${classData.room}`}
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="border-border shadow-sm">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-md text-primary">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Students</p>
              <p className="text-2xl font-bold">{classData.studentCount}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border shadow-sm">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-md text-primary">
              <CheckSquare className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Avg. Attendance</p>
              <p className="text-2xl font-bold">96%</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border shadow-sm">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-md text-primary">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Class GPA</p>
              <p className="text-2xl font-bold">3.4</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border shadow-sm">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-md text-primary">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Subjects</p>
              <p className="text-2xl font-bold">8</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="col-span-1 lg:col-span-2 border-border shadow-sm h-[500px] flex flex-col">
          <CardHeader>
            <CardTitle>Student Roster</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto">
            <div className="space-y-2">
              {classStudents.length > 0 ? (
                classStudents.map((student, i) => (
                  <div key={student.id} className="flex items-center justify-between p-3 border-b border-border last:border-0 hover:bg-muted/50 rounded-sm transition-colors cursor-pointer" onClick={() => navigate(`/students/${student.id}`)}>
                    <div className="flex flex-col">
                      <span className="font-medium text-sm">{student.name}</span>
                      <span className="text-xs text-muted-foreground">{student.id}</span>
                    </div>
                    <div className="flex gap-4 text-sm">
                      <div className="flex flex-col items-end">
                        <span className="text-muted-foreground text-xs">GPA</span>
                        <span className="font-medium">{student.gpa}</span>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="text-muted-foreground text-xs">Att.</span>
                        <span className="font-medium">{student.attendance}%</span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex items-center justify-center h-40 text-muted-foreground">
                  No students found in this class.
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1 border-border shadow-sm h-[500px] flex flex-col">
          <CardHeader>
            <CardTitle>Assigned Subjects</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto">
            <div className="space-y-3">
              {['Mathematics', 'Physics', 'Chemistry', 'English Lit.', 'History', 'Physical Ed.'].map((sub, i) => (
                <div key={i} className="p-3 border border-border rounded-sm bg-muted/20">
                  <h4 className="font-medium text-sm text-foreground">{sub}</h4>
                  <p className="text-xs text-muted-foreground mt-1">Teacher: Teacher Name</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
