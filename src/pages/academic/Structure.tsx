import React, { useState } from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Plus, Edit, Trash2 } from 'lucide-react';

// Common component for Academic Structure Pages
export function AcademicStructurePage({ 
  title, 
  description, 
  data, 
  columns 
}: { 
  title: string, 
  description: string,
  data: any[],
  columns: { key: string, label: string }[]
}) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editItem, setEditItem] = useState<any>(null);

  const handleOpenDialog = (item?: any) => {
    setEditItem(item || null);
    setIsDialogOpen(true);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader 
        title={title} 
        description={description}
        action={
          <Button onClick={() => handleOpenDialog()} className="rounded-sm" type="button">
            <Plus className="mr-2 h-4 w-4" />
            Add New
          </Button>
        }
      />

      <Card className="border-border shadow-sm">
        <div className="w-full max-w-full overflow-x-auto">
          <Table className="[&>div]:max-w-full min-w-max">
            <TableHeader className="bg-muted/50">
              <TableRow>
                {columns.map(col => (
                  <TableHead key={col.key} className="whitespace-nowrap h-10">{col.label}</TableHead>
                ))}
                <TableHead className="text-right h-10">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((row, i) => (
                <TableRow key={i}>
                  {columns.map(col => (
                    <TableCell key={col.key} className="py-3 whitespace-nowrap">
                      {row[col.key]}
                    </TableCell>
                  ))}
                  <TableCell className="text-right py-3">
                    <Button variant="ghost" size="icon" onClick={() => handleOpenDialog(row)} className="h-8 w-8 rounded-sm" type="button">
                      <Edit className="h-4 w-4 text-muted-foreground" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-sm" type="button" onClick={() => console.log('delete')}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-[calc(100%-2rem)] md:max-w-lg rounded-md">
          <DialogHeader>
            <DialogTitle>{editItem ? `Edit ${title.slice(0, -1)}` : `Add New ${title.slice(0, -1)}`}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {columns.map(col => (
              <div key={col.key} className="space-y-2">
                <label className="text-sm font-medium">{col.label}</label>
                <Input defaultValue={editItem ? editItem[col.key] : ''} className="rounded-sm" />
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)} className="rounded-sm" type="button">Cancel</Button>
            <Button onClick={() => setIsDialogOpen(false)} className="rounded-sm" type="button">Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Wrapper Components for different structure pages
export const AcademicYears = () => (
  <AcademicStructurePage 
    title="Academic Years" 
    description="Manage academic sessions and terms."
    data={[
      { id: '1', name: '2023-2024', startDate: '2023-09-01', endDate: '2024-06-30', status: 'Current' },
      { id: '2', name: '2022-2023', startDate: '2022-09-01', endDate: '2023-06-30', status: 'Completed' },
    ]}
    columns={[
      { key: 'name', label: 'Name' },
      { key: 'startDate', label: 'Start Date' },
      { key: 'endDate', label: 'End Date' },
      { key: 'status', label: 'Status' }
    ]}
  />
);

export const Grades = () => (
  <AcademicStructurePage 
    title="Grades" 
    description="Manage academic grade levels."
    data={[
      { id: '1', name: 'Grade 9', level: 'High School' },
      { id: '2', name: 'Grade 10', level: 'High School' },
      { id: '3', name: 'Grade 11', level: 'High School' },
    ]}
    columns={[
      { key: 'name', label: 'Grade Name' },
      { key: 'level', label: 'Level' }
    ]}
  />
);

export const Sections = () => (
  <AcademicStructurePage 
    title="Sections" 
    description="Manage class sections."
    data={[
      { id: '1', name: 'A', capacity: '35' },
      { id: '2', name: 'B', capacity: '35' },
      { id: '3', name: 'C', capacity: '30' },
    ]}
    columns={[
      { key: 'name', label: 'Section Name' },
      { key: 'capacity', label: 'Capacity' }
    ]}
  />
);

export const Subjects = () => (
  <AcademicStructurePage 
    title="Subjects" 
    description="Manage academic subjects and curriculum."
    data={[
      { id: '1', name: 'Mathematics', code: 'MAT101', type: 'Core' },
      { id: '2', name: 'Physics', code: 'PHY101', type: 'Core' },
      { id: '3', name: 'Art', code: 'ART101', type: 'Elective' },
    ]}
    columns={[
      { key: 'name', label: 'Subject Name' },
      { key: 'code', label: 'Subject Code' },
      { key: 'type', label: 'Type' }
    ]}
  />
);
