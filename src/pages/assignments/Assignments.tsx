import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTable, Column } from '@/components/common/DataTable';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Eye, Edit, Trash2, Plus, Upload, CheckCircle2 } from 'lucide-react';

const MOCK_ASSIGNMENTS = [
  { id: 'ASN001', title: 'Calculus Chapter 4 Exercises', subject: 'Mathematics', grade: 'Grade 12', dueDate: '2023-11-05', status: 'Active' },
  { id: 'ASN002', title: 'Cell Structure Essay', subject: 'Biology', grade: 'Grade 10', dueDate: '2023-10-28', status: 'Active' },
  { id: 'ASN003', title: 'World War II Timeline', subject: 'History', grade: 'Grade 11', dueDate: '2023-10-20', status: 'Closed' },
  { id: 'ASN004', title: 'Poetry Analysis', subject: 'English', grade: 'Grade 9', dueDate: '2023-10-25', status: 'Grading' },
];

export default function Assignments() {

  const columns: Column<typeof MOCK_ASSIGNMENTS[0]>[] = [
    { 
      header: 'Title', 
      accessorKey: 'title',
      cell: (item) => <span className="font-medium text-foreground">{item.title}</span>
    },
    { header: 'Subject', accessorKey: 'subject' },
    { header: 'Grade', accessorKey: 'grade' },
    { header: 'Due Date', accessorKey: 'dueDate' },
    { 
      header: 'Status', 
      accessorKey: 'status',
      cell: (item) => {
        let variant: "default" | "secondary" | "destructive" | "outline" = "default";
        if (item.status === 'Closed') variant = "secondary";
        if (item.status === 'Grading') variant = "outline";
        
        return (
          <Badge variant={variant} className="rounded-sm font-normal">
            {item.status}
          </Badge>
        );
      }
    },
    {
      header: 'Actions',
      cell: (item) => (
        <div className="flex items-center gap-2">
          {item.status === 'Active' && (
            <Button variant="outline" size="sm" className="h-8 rounded-sm" type="button" onClick={() => console.log('submit')}>
              <Upload className="mr-1 h-3 w-3" /> Submit
            </Button>
          )}
          {item.status === 'Grading' && (
            <Button variant="outline" size="sm" className="h-8 rounded-sm" type="button" onClick={() => console.log('review')}>
              <CheckCircle2 className="mr-1 h-3 w-3" /> Review
            </Button>
          )}
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-sm" type="button" onClick={() => console.log('view')}>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-sm" type="button" onClick={() => console.log('edit')}>
            <Edit className="h-4 w-4 text-muted-foreground" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-sm" type="button" onClick={() => console.log('delete')}>
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader 
        title="Assignments" 
        description="Manage course assignments, submissions, and grading."
        action={
          <Button className="rounded-sm" type="button" onClick={() => console.log('create')}>
            <Plus className="mr-2 h-4 w-4" />
            Create Assignment
          </Button>
        }
      />
      
      <DataTable 
        data={MOCK_ASSIGNMENTS}
        columns={columns}
        searchKey="title"
        searchPlaceholder="Search assignments..."
      />
    </div>
  );
}
