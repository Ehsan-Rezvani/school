import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTable, Column } from '@/components/common/DataTable';
import { Button } from '@/components/ui/button';
import { MOCK_TEACHERS } from '@/lib/mock-data';
import { Eye, Edit, Trash2, Plus } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';

export default function TeacherList() {
  const navigate = useNavigate();

  const columns: Column<typeof MOCK_TEACHERS[0]>[] = [
    { header: 'ID', accessorKey: 'id' },
    { 
      header: 'Name', 
      accessorKey: 'name',
      cell: (item) => <span className="font-medium text-foreground">{item.name}</span>
    },
    { header: 'Subject', accessorKey: 'subject' },
    { header: 'Grade', accessorKey: 'grade' },
    { header: 'Experience', accessorKey: 'experience' },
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
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-sm" type="button" onClick={() => console.log('view', item)}>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-sm" type="button" onClick={() => console.log('edit', item)}>
            <Edit className="h-4 w-4 text-muted-foreground" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-sm" type="button" onClick={() => console.log('delete', item)}>
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader 
        title="Teachers" 
        description="Manage teacher records, assignments, and schedules."
        action={
          <Button className="rounded-sm" type="button" onClick={() => console.log('add')}>
            <Plus className="mr-2 h-4 w-4" />
            Add Teacher
          </Button>
        }
      />
      
      <DataTable 
        data={MOCK_TEACHERS}
        columns={columns}
        searchKey="name"
        searchPlaceholder="Search by teacher name..."
      />
    </div>
  );
}
