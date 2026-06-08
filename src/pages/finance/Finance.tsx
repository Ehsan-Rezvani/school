import React, { useState } from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTable, Column } from '@/components/common/DataTable';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CreditCard, Download, Eye, Plus, DollarSign, Activity, AlertCircle } from 'lucide-react';
import { MOCK_FEES } from '@/lib/mock-data';

export default function Finance() {
  const [activeTab, setActiveTab] = useState('fees');

  const columns: Column<typeof MOCK_FEES[0]>[] = [
    { header: 'ID', accessorKey: 'id' },
    { 
      header: 'Student Name', 
      accessorKey: 'studentName',
      cell: (item) => <span className="font-medium text-foreground">{item.studentName}</span>
    },
    { header: 'Grade', accessorKey: 'grade' },
    { 
      header: 'Total Amount', 
      accessorKey: 'totalAmount',
      cell: (item) => `$${item.totalAmount.toLocaleString()}`
    },
    { 
      header: 'Paid Amount', 
      accessorKey: 'paidAmount',
      cell: (item) => `$${item.paidAmount.toLocaleString()}`
    },
    { 
      header: 'Balance', 
      cell: (item) => {
        const balance = item.totalAmount - item.paidAmount;
        return <span className={balance > 0 ? "text-destructive font-medium" : "text-success font-medium"}>
          ${balance.toLocaleString()}
        </span>
      }
    },
    { 
      header: 'Status', 
      accessorKey: 'status',
      cell: (item) => {
        let variant: "default" | "secondary" | "destructive" | "outline" = "default";
        if (item.status === 'Paid') variant = "default"; // Will map to success via class or just default
        if (item.status === 'Partial') variant = "outline";
        if (item.status === 'Unpaid') variant = "destructive";
        
        return (
          <Badge variant={variant} className={`rounded-sm font-normal ${item.status === 'Paid' ? 'bg-success text-success-foreground' : ''}`}>
            {item.status}
          </Badge>
        );
      }
    },
    {
      header: 'Actions',
      cell: (item) => (
        <div className="flex items-center gap-2">
          {item.status !== 'Paid' && (
            <Button variant="outline" size="sm" className="h-8 rounded-sm" type="button" onClick={() => console.log('pay')}>
              <CreditCard className="mr-1 h-3 w-3" /> Pay
            </Button>
          )}
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-sm" type="button" onClick={() => console.log('download')}>
            <Download className="h-4 w-4 text-muted-foreground" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader 
        title="Finance Management" 
        description="Manage fee structures, student payments, and financial reports."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="border-border shadow-sm">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-success/10 rounded-md text-success">
              <DollarSign className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Collected</p>
              <p className="text-2xl font-bold">$15,000</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border shadow-sm">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-destructive/10 rounded-md text-destructive">
              <AlertCircle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Outstanding Balance</p>
              <p className="text-2xl font-bold">$11,000</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border shadow-sm">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-md text-primary">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Expected Revenue</p>
              <p className="text-2xl font-bold">$26,000</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="w-full sm:w-auto overflow-x-auto justify-start flex-nowrap rounded-sm bg-muted/50 border border-border p-1 mb-6">
          <TabsTrigger value="fees" className="rounded-sm">Student Fees</TabsTrigger>
          <TabsTrigger value="structure" className="rounded-sm">Fee Structure</TabsTrigger>
          <TabsTrigger value="transactions" className="rounded-sm">Transactions</TabsTrigger>
        </TabsList>
        
        <TabsContent value="fees" className="space-y-4 outline-none">
          <div className="flex justify-end mb-4">
            <Button className="rounded-sm" type="button" onClick={() => console.log('generate')}>
              <Plus className="mr-2 h-4 w-4" />
              Generate Invoices
            </Button>
          </div>
          <DataTable 
            data={MOCK_FEES}
            columns={columns}
            searchKey="studentName"
            searchPlaceholder="Search by student name..."
          />
        </TabsContent>

        <TabsContent value="structure" className="outline-none">
          <Card className="border-border shadow-sm p-8 text-center text-muted-foreground">
            <p>Fee structure configuration interface will be displayed here.</p>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="outline-none">
          <Card className="border-border shadow-sm p-8 text-center text-muted-foreground">
            <p>Recent transactions history will be displayed here.</p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
