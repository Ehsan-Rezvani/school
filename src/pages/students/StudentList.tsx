import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTable, Column } from '@/components/common/DataTable';
import { Button } from '@/components/ui/button';
import { MOCK_STUDENTS } from '@/lib/mock-data';
import { Eye, Edit, Trash2, Plus } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';

export default function StudentList() {
  const navigate = useNavigate();

  const columns: Column<typeof MOCK_STUDENTS[0]>[] = [
    { header: 'ID', accessorKey: 'id' },
    { 
      header: 'Name', 
      accessorKey: 'name',
      cell: (item) => <span className="font-medium text-foreground">{item.name}</span>
    },
    { header: 'Grade', accessorKey: 'grade' },
    { header: 'Section', accessorKey: 'section' },
    { header: 'Gender', accessorKey: 'gender' },
    { 
      header: 'Status', 
      accessorKey: 'status',
      cell: (item) => (
        <Badge variant={item.status === 'Active' ? 'default' : 'secondary'} className="rounded-sm font-normal">
          {item.status}
        </Badge>
      )
    },
    {
      header: 'Actions',
      cell: (item) => (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-sm" onClick={() => navigate(`/students/${item.id}`)} type="button">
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
        title="Students" 
        description="Manage student records, view profiles, and update information."
        action={
          <Button onClick={() => navigate('/students/register')} className="rounded-sm" type="button">
            <Plus className="mr-2 h-4 w-4" />
            Add Student
          </Button>
        }
      />
      
      <DataTable 
        data={MOCK_STUDENTS}
        columns={columns}
        searchKey="name"
        searchPlaceholder="Search by student name..."
      />
    </div>
  );
}
