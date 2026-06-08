import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Mail, Phone, MapPin, Calendar, Edit } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_STUDENTS } from '@/lib/mock-data';

export default function StudentProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Find student or fallback to first
  const student = MOCK_STUDENTS.find(s => s.id === id) || MOCK_STUDENTS[0];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-2">
        <Button variant="ghost" onClick={() => navigate('/students')} className="pl-0 hover:bg-transparent" type="button">
          &larr; Back to Students
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Sidebar */}
        <Card className="col-span-1 border-border shadow-sm">
          <CardContent className="p-6">
            <div className="flex flex-col items-center text-center space-y-4">
              <Avatar className="h-32 w-32 border-4 border-muted">
                <AvatarImage src={`https://i.pravatar.cc/150?u=${student.id}`} />
                <AvatarFallback className="text-4xl">{student.name.charAt(0)}</AvatarFallback>
              </Avatar>
              
              <div>
                <h2 className="text-xl font-bold text-foreground">{student.name}</h2>
                <p className="text-sm text-muted-foreground">{student.id} • {student.grade} - {student.section}</p>
              </div>
              
              <div className="flex gap-2 w-full pt-4">
                <Button className="flex-1 rounded-sm" variant="default" type="button" onClick={() => console.log('message')}>Message</Button>
                <Button className="flex-1 rounded-sm" variant="outline" type="button" onClick={() => console.log('edit')}><Edit className="mr-2 h-4 w-4"/> Edit</Button>
              </div>

              <div className="w-full pt-6 space-y-4 text-sm">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Mail className="h-4 w-4 shrink-0" />
                  <span className="truncate">{student.name.toLowerCase().replace(' ', '.')}@student.edu</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <MapPin className="h-4 w-4 shrink-0" />
                  <span>123 Education St, NY</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Calendar className="h-4 w-4 shrink-0" />
                  <span>Joined: Sep 2022</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Content */}
        <div className="col-span-1 md:col-span-2">
          <Tabs defaultValue="personal" className="w-full">
            <TabsList className="w-full sm:w-auto overflow-x-auto justify-start flex-nowrap rounded-sm bg-muted/50 border border-border p-1">
              <TabsTrigger value="personal" className="rounded-sm">Personal Info</TabsTrigger>
              <TabsTrigger value="academic" className="rounded-sm">Academic</TabsTrigger>
              <TabsTrigger value="attendance" className="rounded-sm">Attendance</TabsTrigger>
              <TabsTrigger value="fees" className="rounded-sm">Fees</TabsTrigger>
            </TabsList>
            
            <div className="mt-6">
              <TabsContent value="personal" className="space-y-6 outline-none">
                <Card className="border-border shadow-sm">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Basic Information</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                      <div>
                        <p className="text-sm text-muted-foreground">First Name</p>
                        <p className="font-medium text-foreground">{student.name.split(' ')[0]}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Last Name</p>
                        <p className="font-medium text-foreground">{student.name.split(' ')[1] || '-'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Gender</p>
                        <p className="font-medium text-foreground">{student.gender}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Date of Birth</p>
                        <p className="font-medium text-foreground">May 15, 2008</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Blood Group</p>
                        <p className="font-medium text-foreground">O+</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Religion</p>
                        <p className="font-medium text-foreground">-</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border shadow-sm">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Parent Information</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                      <div>
                        <p className="text-sm text-muted-foreground">Father's Name</p>
                        <p className="font-medium text-foreground">Robert {student.name.split(' ')[1] || 'Parent'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Mother's Name</p>
                        <p className="font-medium text-foreground">Sarah {student.name.split(' ')[1] || 'Parent'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Father's Contact</p>
                        <p className="font-medium text-foreground">+1 (555) 987-6543</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Mother's Contact</p>
                        <p className="font-medium text-foreground">+1 (555) 987-6544</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="academic" className="space-y-6 outline-none">
                <Card className="border-border shadow-sm">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Current Academic Status</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                      <div className="p-4 bg-muted/30 rounded-sm border border-border">
                        <p className="text-sm text-muted-foreground">GPA</p>
                        <p className="text-2xl font-semibold mt-1">{student.gpa}</p>
                      </div>
                      <div className="p-4 bg-muted/30 rounded-sm border border-border">
                        <p className="text-sm text-muted-foreground">Credits</p>
                        <p className="text-2xl font-semibold mt-1">24</p>
                      </div>
                      <div className="p-4 bg-muted/30 rounded-sm border border-border">
                        <p className="text-sm text-muted-foreground">Class Rank</p>
                        <p className="text-2xl font-semibold mt-1">12/32</p>
                      </div>
                      <div className="p-4 bg-muted/30 rounded-sm border border-border">
                        <p className="text-sm text-muted-foreground">Discipline</p>
                        <p className="text-2xl font-semibold mt-1 text-success">Good</p>
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold mb-4">Subject Grades</h3>
                    <div className="space-y-3">
                      {['Mathematics', 'Physics', 'Chemistry', 'English', 'History'].map((sub, i) => (
                        <div key={i} className="flex items-center justify-between p-3 border border-border rounded-sm">
                          <span className="font-medium">{sub}</span>
                          <span className="font-semibold text-primary">A-</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="attendance" className="outline-none">
                <Card className="border-border shadow-sm">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Attendance Overview</h3>
                    <div className="mb-6 p-6 border border-border rounded-sm flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-primary mb-2">{student.attendance}%</div>
                        <p className="text-muted-foreground">Overall Attendance Rate</p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground text-center">Detailed attendance chart would render here.</p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="fees" className="outline-none">
                <Card className="border-border shadow-sm">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Fee Status</h3>
                    <div className="flex items-center justify-between p-4 bg-success/10 border border-success/20 rounded-sm">
                      <div>
                        <p className="font-semibold text-success-foreground">Fully Paid</p>
                        <p className="text-sm text-success-foreground/80 mt-1">No outstanding balance for current term.</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-success-foreground">$0.00</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
