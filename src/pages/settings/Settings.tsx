import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useTheme } from '@/contexts/ThemeContext';
import { toast } from 'sonner';

export default function Settings() {
  const { theme, setTheme } = useTheme();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Settings saved successfully');
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl">
      <PageHeader 
        title="System Settings" 
        description="Configure school information, roles, and system preferences."
      />

      <Tabs defaultValue="school" className="w-full">
        <TabsList className="w-full sm:w-auto overflow-x-auto justify-start flex-nowrap rounded-sm bg-muted/50 border border-border p-1 mb-6">
          <TabsTrigger value="school" className="rounded-sm">School Info</TabsTrigger>
          <TabsTrigger value="users" className="rounded-sm">User Management</TabsTrigger>
          <TabsTrigger value="preferences" className="rounded-sm">Preferences</TabsTrigger>
        </TabsList>

        <TabsContent value="school" className="outline-none">
          <Card className="border-border shadow-sm">
            <CardHeader>
              <CardTitle>School Information</CardTitle>
              <CardDescription>Update the primary details of the institution.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSave} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="schoolName">School Name</Label>
                    <Input id="schoolName" defaultValue="EduManage Academy" className="rounded-sm" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="schoolCode">Institution Code</Label>
                    <Input id="schoolCode" defaultValue="EDU-1001" className="rounded-sm" />
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" defaultValue="123 Education Street, Learning District, NY 10001" className="rounded-sm" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Contact Number</Label>
                    <Input id="phone" defaultValue="+1 (555) 123-4567" className="rounded-sm" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Primary Email</Label>
                    <Input id="email" defaultValue="info@edumanage.edu" type="email" className="rounded-sm" />
                  </div>
                </div>
                <div className="border-t border-border pt-4">
                  <Button type="submit" className="rounded-sm">Save Changes</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="outline-none">
          <Card className="border-border shadow-sm p-8 text-center text-muted-foreground">
            <p>User management and role permission interface will be displayed here.</p>
          </Card>
        </TabsContent>

        <TabsContent value="preferences" className="outline-none space-y-6">
          <Card className="border-border shadow-sm">
            <CardHeader>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>Customize how the application looks on your device.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Theme Preference</Label>
                  <p className="text-sm text-muted-foreground">Select your preferred color theme</p>
                </div>
                <div className="flex items-center space-x-2 bg-muted p-1 rounded-sm border border-border">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className={`rounded-sm ${theme === 'light' ? 'bg-background shadow-sm' : ''}`}
                    onClick={() => setTheme('light')}
                  >
                    Light
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className={`rounded-sm ${theme === 'dark' ? 'bg-background shadow-sm' : ''}`}
                    onClick={() => setTheme('dark')}
                  >
                    Dark
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className={`rounded-sm ${theme === 'system' ? 'bg-background shadow-sm' : ''}`}
                    onClick={() => setTheme('system')}
                  >
                    System
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border shadow-sm">
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>Configure how you receive system alerts.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Email Notifications</Label>
                  <p className="text-sm text-muted-foreground">Receive daily summaries via email</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>In-App Alerts</Label>
                  <p className="text-sm text-muted-foreground">Show popup toasts for events</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>SMS Notifications</Label>
                  <p className="text-sm text-muted-foreground">Critical alerts sent via text</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
