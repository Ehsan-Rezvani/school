import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTable, Column } from '@/components/common/DataTable';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, Edit, Eye, Plus, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MOCK_EXAMS = [
  { id: 'EXM001', name: 'Mid-Term Mathematics', subject: 'Mathematics', grade: 'Grade 10', date: '2023-10-25', time: '09:00 AM', status: 'Upcoming' },
  { id: 'EXM002', name: 'Physics Final Theory', subject: 'Physics', grade: 'Grade 11', date: '2023-11-10', time: '10:30 AM', status: 'Upcoming' },
  { id: 'EXM003', name: 'History Quiz 3', subject: 'History', grade: 'Grade 9', date: '2023-10-15', time: '08:00 AM', status: 'Completed' },
  { id: 'EXM004', name: 'Biology Practical', subject: 'Biology', grade: 'Grade 12', date: '2023-10-18', time: '13:00 PM', status: 'Completed' },
];

export default function Examinations() {
  const navigate = useNavigate();

  const columns: Column<typeof MOCK_EXAMS[0]>[] = [
    { 
      header: 'Exam Name', 
      accessorKey: 'name',
      cell: (item) => <span className="font-medium text-foreground">{item.name}</span>
    },
    { header: 'Subject', accessorKey: 'subject' },
    { header: 'Grade', accessorKey: 'grade' },
    { 
      header: 'Date & Time', 
      cell: (item) => (
        <div className="flex flex-col">
          <span className="flex items-center text-sm"><Calendar className="mr-1 h-3 w-3" /> {item.date}</span>
          <span className="flex items-center text-xs text-muted-foreground mt-0.5"><Clock className="mr-1 h-3 w-3" /> {item.time}</span>
        </div>
      )
    },
    { 
      header: 'Status', 
      accessorKey: 'status',
      cell: (item) => (
        <Badge variant={item.status === 'Upcoming' ? 'default' : 'secondary'} className="rounded-sm font-normal">
          {item.status}
        </Badge>
      )
    },
    {
      header: 'Actions',
      cell: (item) => (
        <div className="flex items-center gap-2">
          {item.status === 'Completed' && (
            <Button variant="outline" size="sm" className="h-8 rounded-sm" onClick={() => navigate('/grading')} type="button">
              <FileText className="mr-1 h-3 w-3" /> Marks
            </Button>
          )}
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-sm" type="button" onClick={() => console.log('edit')}>
            <Edit className="h-4 w-4 text-muted-foreground" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader 
        title="Examinations" 
        description="Manage exam schedules, details, and view results."
        action={
          <Button className="rounded-sm" type="button" onClick={() => console.log('schedule')}>
            <Plus className="mr-2 h-4 w-4" />
            Schedule Exam
          </Button>
        }
      />
      
      <DataTable 
        data={MOCK_EXAMS}
        columns={columns}
        searchKey="name"
        searchPlaceholder="Search by exam name..."
      />
    </div>
  );
}
