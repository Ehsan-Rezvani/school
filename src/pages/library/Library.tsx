import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTable, Column } from '@/components/common/DataTable';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Book, Plus, Edit, Trash2 } from 'lucide-react';
import { MOCK_BOOKS } from '@/lib/mock-data';

export default function Library() {

  const columns: Column<typeof MOCK_BOOKS[0]>[] = [
    { 
      header: 'Title', 
      accessorKey: 'title',
      cell: (item) => <span className="font-medium text-foreground">{item.title}</span>
    },
    { header: 'Author', accessorKey: 'author' },
    { header: 'Category', accessorKey: 'category' },
    { header: 'ISBN', accessorKey: 'isbn' },
    { 
      header: 'Status', 
      accessorKey: 'status',
      cell: (item) => {
        let variant: "default" | "secondary" | "destructive" | "outline" = "default";
        if (item.status === 'Available') variant = "default"; // mapped to success
        if (item.status === 'Borrowed') variant = "secondary";
        if (item.status === 'Overdue') variant = "destructive";
        
        return (
          <Badge variant={variant} className={`rounded-sm font-normal ${item.status === 'Available' ? 'bg-success text-success-foreground' : ''}`}>
            {item.status}
          </Badge>
        );
      }
    },
    {
      header: 'Actions',
      cell: (item) => (
        <div className="flex items-center gap-2">
          {item.status === 'Available' && (
            <Button variant="outline" size="sm" className="h-8 rounded-sm" type="button" onClick={() => console.log('issue')}>
              Issue
            </Button>
          )}
          {item.status !== 'Available' && (
            <Button variant="outline" size="sm" className="h-8 rounded-sm" type="button" onClick={() => console.log('return')}>
              Return
            </Button>
          )}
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
        title="Library Management" 
        description="Manage book inventory, categories, and borrowing records."
        action={
          <Button className="rounded-sm" type="button" onClick={() => console.log('add book')}>
            <Plus className="mr-2 h-4 w-4" />
            Add Book
          </Button>
        }
      />
      
      <DataTable 
        data={MOCK_BOOKS}
        columns={columns}
        searchKey="title"
        searchPlaceholder="Search books by title..."
      />
    </div>
  );
}
