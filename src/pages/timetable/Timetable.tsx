import React, { useState } from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function Timetable() {
  const [viewRole, setViewRole] = useState('student');
  const [selectedEntity, setSelectedEntity] = useState('Grade 10A');

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const timeSlots = [
    '08:00 - 08:45',
    '08:45 - 09:30',
    '09:30 - 10:15',
    '10:15 - 10:30', // Break
    '10:30 - 11:15',
    '11:15 - 12:00',
    '12:00 - 12:45', // Lunch
    '12:45 - 13:30',
    '13:30 - 14:15'
  ];

  // Mock schedule grid
  const getSubject = (dayIndex: number, slotIndex: number) => {
    if (slotIndex === 3) return { type: 'break', name: 'Recess' };
    if (slotIndex === 6) return { type: 'break', name: 'Lunch Break' };
    
    const subjects = ['Mathematics', 'Physics', 'Chemistry', 'English', 'History', 'Physical Ed.', 'Art', 'Computer Sci.'];
    return { 
      type: 'class', 
      name: subjects[(dayIndex + slotIndex) % subjects.length],
      room: `Room ${100 + (dayIndex * slotIndex) % 50}`
    };
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader 
        title="Timetable" 
        description="View class schedules and teacher allocations."
      />

      <Card className="border-border shadow-sm mb-6">
        <CardContent className="p-4 flex flex-col sm:flex-row gap-4">
          <div className="space-y-2 flex-1">
            <label className="text-sm font-medium">View For</label>
            <Select value={viewRole} onValueChange={setViewRole}>
              <SelectTrigger className="rounded-sm">
                <SelectValue placeholder="Select view type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="student">Class / Student</SelectItem>
                <SelectItem value="teacher">Teacher</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2 flex-1">
            <label className="text-sm font-medium">{viewRole === 'student' ? 'Select Class' : 'Select Teacher'}</label>
            <Select value={selectedEntity} onValueChange={setSelectedEntity}>
              <SelectTrigger className="rounded-sm">
                <SelectValue placeholder="Select entity" />
              </SelectTrigger>
              <SelectContent>
                {viewRole === 'student' ? (
                  <>
                    <SelectItem value="Grade 10A">Grade 10A</SelectItem>
                    <SelectItem value="Grade 10B">Grade 10B</SelectItem>
                    <SelectItem value="Grade 11A">Grade 11A</SelectItem>
                  </>
                ) : (
                  <>
                    <SelectItem value="Robert Thomas">Robert Thomas (Math)</SelectItem>
                    <SelectItem value="Jennifer Jackson">Jennifer Jackson (Eng)</SelectItem>
                  </>
                )}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="bg-card border border-border rounded-md shadow-sm overflow-hidden">
        <div className="w-full max-w-full overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse min-w-max">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium border-b border-r border-border w-32 whitespace-nowrap">Time</th>
                {days.map(day => (
                  <th key={day} className="px-4 py-3 font-medium border-b border-r border-border text-center whitespace-nowrap min-w-[150px]">
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {timeSlots.map((time, slotIdx) => (
                <tr key={time} className="border-b border-border last:border-0 hover:bg-muted/10">
                  <td className="px-4 py-3 border-r border-border font-medium text-muted-foreground whitespace-nowrap">
                    {time}
                  </td>
                  {days.map((day, dayIdx) => {
                    const subject = getSubject(dayIdx, slotIdx);
                    if (subject.type === 'break') {
                      // Only render break cell for the first day, and make it span across
                      if (dayIdx === 0) {
                        return (
                          <td key={day} colSpan={5} className="px-4 py-2 bg-muted/30 text-center font-medium text-muted-foreground italic">
                            {subject.name}
                          </td>
                        );
                      }
                      return null;
                    }
                    
                    return (
                      <td key={day} className="px-4 py-3 border-r border-border align-top">
                        <div className="flex flex-col h-full justify-center">
                          <span className="font-medium text-foreground">{subject.name}</span>
                          <span className="text-xs text-muted-foreground mt-1">{subject.room}</span>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
