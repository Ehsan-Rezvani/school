import React, { useState } from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const STEPS = ['Personal Info', 'Parent Info', 'Academic Info', 'Review'];

export default function StudentRegistration() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(s => s + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(s => s - 1);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await new Promise(r => setTimeout(r, 1000));
      toast.success('Student registered successfully');
      navigate('/students');
    } catch (error) {
      toast.error('Failed to register student');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-2">
        <Button variant="ghost" onClick={() => navigate('/students')} className="pl-0 hover:bg-transparent" type="button">
          &larr; Back to Students
        </Button>
      </div>

      <PageHeader 
        title="Student Registration" 
        description="Register a new student into the system."
      />

      {/* Stepper */}
      <div className="mb-8 relative">
        <div className="absolute top-1/2 left-0 w-full h-px bg-border -translate-y-1/2 z-0 hidden sm:block"></div>
        <div className="relative z-10 flex flex-col sm:flex-row justify-between gap-4 sm:gap-0">
          {STEPS.map((step, idx) => (
            <div key={idx} className="flex sm:flex-col items-center gap-3 sm:gap-2 bg-background sm:px-2">
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0 border-2 transition-colors",
                currentStep > idx ? "bg-primary border-primary text-primary-foreground" : 
                currentStep === idx ? "bg-background border-primary text-primary" : 
                "bg-muted border-muted-foreground text-muted-foreground"
              )}>
                {currentStep > idx ? <Check className="h-4 w-4" /> : idx + 1}
              </div>
              <span className={cn(
                "text-sm font-medium",
                currentStep >= idx ? "text-foreground" : "text-muted-foreground"
              )}>{step}</span>
            </div>
          ))}
        </div>
      </div>

      <Card className="border-border shadow-sm">
        <CardHeader>
          <CardTitle>{STEPS[currentStep]}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            
            {/* Step 1: Personal Info */}
            <div className={cn("space-y-4", currentStep !== 0 && "hidden")}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">First Name <span className="text-destructive">*</span></label>
                  <Input placeholder="Enter first name" required={currentStep === 0} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Last Name <span className="text-destructive">*</span></label>
                  <Input placeholder="Enter last name" required={currentStep === 0} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Date of Birth <span className="text-destructive">*</span></label>
                  <Input type="date" required={currentStep === 0} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Gender <span className="text-destructive">*</span></label>
                  <select className="flex h-9 w-full rounded-sm border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Step 2: Parent Info */}
            <div className={cn("space-y-4", currentStep !== 1 && "hidden")}>
              <div className="grid grid-cols-1 gap-4">
                <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Primary Contact (Father)</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Name</label>
                    <Input placeholder="Parent's full name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Phone</label>
                    <Input placeholder="Phone number" />
                  </div>
                </div>
                
                <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mt-4">Secondary Contact (Mother)</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Name</label>
                    <Input placeholder="Parent's full name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Phone</label>
                    <Input placeholder="Phone number" />
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Academic Info */}
            <div className={cn("space-y-4", currentStep !== 2 && "hidden")}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Admission Date <span className="text-destructive">*</span></label>
                  <Input type="date" required={currentStep === 2} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Grade to Enroll <span className="text-destructive">*</span></label>
                  <select className="flex h-9 w-full rounded-sm border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                    <option value="">Select Grade</option>
                    <option value="9">Grade 9</option>
                    <option value="10">Grade 10</option>
                    <option value="11">Grade 11</option>
                    <option value="12">Grade 12</option>
                  </select>
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-sm font-medium">Previous School</label>
                  <Input placeholder="Name of previous school" />
                </div>
              </div>
            </div>

            {/* Step 4: Review */}
            <div className={cn("space-y-4", currentStep !== 3 && "hidden")}>
              <div className="bg-muted/30 p-6 rounded-sm border border-border">
                <p className="text-sm text-muted-foreground text-center">
                  Review the entered information carefully. Click Submit to finalize registration.
                  (Mock UI - fields are not populated here)
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between mt-8 pt-4 border-t border-border">
              <Button 
                type="button" 
                variant="outline" 
                onClick={handleBack}
                disabled={currentStep === 0 || isSubmitting}
                className="rounded-sm"
              >
                Back
              </Button>
              
              {currentStep < STEPS.length - 1 ? (
                <Button 
                  type="button" 
                  onClick={handleNext}
                  className="rounded-sm"
                >
                  Next Step
                </Button>
              ) : (
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="rounded-sm"
                >
                  {isSubmitting ? 'Registering...' : 'Complete Registration'}
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
