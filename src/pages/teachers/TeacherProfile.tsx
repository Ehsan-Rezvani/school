import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Mail, Phone, MapPin, Calendar, Edit, Briefcase, GraduationCap } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_TEACHERS } from '@/lib/mock-data';

export default function TeacherProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Find teacher or fallback to first
  const teacher = MOCK_TEACHERS.find(t => t.id === id) || MOCK_TEACHERS[0];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-2">
        <Button variant="ghost" onClick={() => navigate('/teachers')} className="pl-0 hover:bg-transparent" type="button">
          &larr; Back to Teachers
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Sidebar */}
        <Card className="col-span-1 border-border shadow-sm">
          <CardContent className="p-6">
            <div className="flex flex-col items-center text-center space-y-4">
              <Avatar className="h-32 w-32 border-4 border-muted">
                <AvatarImage src={`https://i.pravatar.cc/150?u=${teacher.id}`} />
                <AvatarFallback className="text-4xl">{teacher.name.charAt(0)}</AvatarFallback>
              </Avatar>
              
              <div>
                <h2 className="text-xl font-bold text-foreground">{teacher.name}</h2>
                <p className="text-sm text-primary font-medium">{teacher.subject} Teacher</p>
                <p className="text-xs text-muted-foreground mt-1">{teacher.id}</p>
              </div>
              
              <div className="flex gap-2 w-full pt-4">
                <Button className="flex-1 rounded-sm" variant="default" type="button" onClick={() => console.log('message')}>Message</Button>
                <Button className="flex-1 rounded-sm" variant="outline" type="button" onClick={() => console.log('edit')}><Edit className="mr-2 h-4 w-4"/> Edit</Button>
              </div>

              <div className="w-full pt-6 space-y-4 text-sm">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Mail className="h-4 w-4 shrink-0" />
                  <span className="truncate">{teacher.name.toLowerCase().replace(' ', '.')}@school.edu</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>+1 (555) 234-5678</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <MapPin className="h-4 w-4 shrink-0" />
                  <span>456 Faculty Ave, NY</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Briefcase className="h-4 w-4 shrink-0" />
                  <span>{teacher.experience} Experience</span>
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
              <TabsTrigger value="qualifications" className="rounded-sm">Qualifications</TabsTrigger>
              <TabsTrigger value="subjects" className="rounded-sm">Assigned Subjects</TabsTrigger>
              <TabsTrigger value="timetable" className="rounded-sm">Timetable</TabsTrigger>
            </TabsList>
            
            <div className="mt-6">
              <TabsContent value="personal" className="space-y-6 outline-none">
                <Card className="border-border shadow-sm">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Basic Information</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                      <div>
                        <p className="text-sm text-muted-foreground">First Name</p>
                        <p className="font-medium text-foreground">{teacher.name.split(' ')[0]}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Last Name</p>
                        <p className="font-medium text-foreground">{teacher.name.split(' ')[1] || '-'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Date of Birth</p>
                        <p className="font-medium text-foreground">Aug 22, 1985</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Date of Joining</p>
                        <p className="font-medium text-foreground">Sep 01, 2015</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="qualifications" className="space-y-6 outline-none">
                <Card className="border-border shadow-sm">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-6 flex items-center">
                      <GraduationCap className="mr-2 h-5 w-5" /> Education
                    </h3>
                    <div className="space-y-6">
                      <div className="relative pl-6 border-l-2 border-primary/20">
                        <div className="absolute w-3 h-3 bg-primary rounded-full -left-[7px] top-1"></div>
                        <h4 className="font-semibold">Master of Education (M.Ed)</h4>
                        <p className="text-sm text-muted-foreground">State University • 2012 - 2014</p>
                      </div>
                      <div className="relative pl-6 border-l-2 border-primary/20">
                        <div className="absolute w-3 h-3 bg-primary rounded-full -left-[7px] top-1"></div>
                        <h4 className="font-semibold">Bachelor of Science in {teacher.subject}</h4>
                        <p className="text-sm text-muted-foreground">National College • 2008 - 2012</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="subjects" className="outline-none">
                <Card className="border-border shadow-sm">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Assigned Classes</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 border border-border rounded-sm">
                        <div>
                          <span className="font-medium block">Grade 10A</span>
                          <span className="text-xs text-muted-foreground">{teacher.subject}</span>
                        </div>
                        <span className="text-sm font-medium">5 periods/week</span>
                      </div>
                      <div className="flex items-center justify-between p-3 border border-border rounded-sm">
                        <div>
                          <span className="font-medium block">Grade 10B</span>
                          <span className="text-xs text-muted-foreground">{teacher.subject}</span>
                        </div>
                        <span className="text-sm font-medium">5 periods/week</span>
                      </div>
                      <div className="flex items-center justify-between p-3 border border-border rounded-sm bg-primary/5">
                        <div>
                          <span className="font-medium block text-primary">Class Teacher (Grade 10A)</span>
                          <span className="text-xs text-muted-foreground">Advisory & Homeroom</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="timetable" className="outline-none">
                <Card className="border-border shadow-sm">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Weekly Schedule Overview</h3>
                    <div className="mb-6 p-6 border border-border rounded-sm flex items-center justify-center bg-muted/20">
                      <p className="text-sm text-muted-foreground text-center">Timetable visualization will render here.</p>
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
