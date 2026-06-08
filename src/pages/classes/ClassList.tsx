import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTable, Column } from '@/components/common/DataTable';
import { Button } from '@/components/ui/button';
import { MOCK_CLASSES } from '@/lib/mock-data';
import { Eye, Edit, Trash2, Plus, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ClassList() {
  const navigate = useNavigate();

  const columns: Column<typeof MOCK_CLASSES[0]>[] = [
    { header: 'Class ID', accessorKey: 'id' },
    { 
      header: 'Grade', 
      accessorKey: 'grade',
      cell: (item) => <span className="font-medium text-foreground">{item.grade}</span>
    },
    { header: 'Section', accessorKey: 'section' },
    { header: 'Class Teacher', accessorKey: 'classTeacher' },
    { header: 'Room', accessorKey: 'room' },
    { 
      header: 'Students', 
      accessorKey: 'studentCount',
      cell: (item) => (
        <div className="flex items-center text-muted-foreground">
          <Users className="mr-1 h-3 w-3" />
          {item.studentCount}
        </div>
      )
    },
    {
      header: 'Actions',
      cell: (item) => (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-sm" onClick={() => navigate(`/classes/${item.id}`)} type="button">
            <Eye className="h-4 w-4 text-muted-foreground" />
          </Button>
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
        title="Classes" 
        description="Manage classes, sections, and class teacher assignments."
        action={
          <Button className="rounded-sm" type="button" onClick={() => console.log('add')}>
            <Plus className="mr-2 h-4 w-4" />
            Add Class
          </Button>
        }
      />
      
      <DataTable 
        data={MOCK_CLASSES}
        columns={columns}
        searchKey="classTeacher"
        searchPlaceholder="Search by teacher name..."
      />
    </div>
  );
}
