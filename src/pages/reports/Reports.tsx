import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FileText, Download, BarChart2, Users, DollarSign } from 'lucide-react';

export default function Reports() {
  const reportTypes = [
    { id: 'academic', title: 'Academic Performance', icon: FileText, desc: 'Student grades, GPA, and subject analytics' },
    { id: 'attendance', title: 'Attendance Analytics', icon: Users, desc: 'Daily, monthly, and term-wise attendance data' },
    { id: 'finance', title: 'Financial Summary', icon: DollarSign, desc: 'Revenue, fee collection, and outstanding balances' },
    { id: 'custom', title: 'Custom Export', icon: BarChart2, desc: 'Build a custom report with specific data points' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader 
        title="Reports & Analytics" 
        description="Generate and export comprehensive system reports."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {reportTypes.map((report) => (
          <Card key={report.id} className="border-border shadow-sm hover:border-primary/50 transition-colors cursor-pointer group">
            <CardContent className="p-6 flex items-start gap-4">
              <div className="p-3 bg-muted rounded-md text-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-colors shrink-0">
                <report.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">{report.title}</h3>
                <p className="text-sm text-muted-foreground">{report.desc}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-border shadow-sm">
        <CardHeader>
          <CardTitle>Generate Academic Report</CardTitle>
          <CardDescription>Select parameters to generate a detailed academic report.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Academic Year</label>
              <Select defaultValue="2023-2024">
                <SelectTrigger className="rounded-sm">
                  <SelectValue placeholder="Select Year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2023-2024">2023-2024</SelectItem>
                  <SelectItem value="2022-2023">2022-2023</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Grade</label>
              <Select defaultValue="all">
                <SelectTrigger className="rounded-sm">
                  <SelectValue placeholder="Select Grade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Grades</SelectItem>
                  <SelectItem value="10">Grade 10</SelectItem>
                  <SelectItem value="11">Grade 11</SelectItem>
                  <SelectItem value="12">Grade 12</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Format</label>
              <Select defaultValue="pdf">
                <SelectTrigger className="rounded-sm">
                  <SelectValue placeholder="Select Format" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pdf">PDF Document</SelectItem>
                  <SelectItem value="csv">CSV / Excel</SelectItem>
                  <SelectItem value="json">JSON Data</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="flex gap-4 border-t border-border pt-6">
            <Button className="rounded-sm" type="button" onClick={() => console.log('generate')}>Generate Report</Button>
            <Button variant="outline" className="rounded-sm" type="button" onClick={() => console.log('export')}>
              <Download className="mr-2 h-4 w-4" /> Export Data
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
