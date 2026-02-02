'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { ChevronRight, ChevronLeft, Droplets, User, Activity, Thermometer } from 'lucide-react';

const CONDITIONS = [
  'Diabetes', 'BP (Low/High)', 'Kidney issues', 'Heart condition', 'Thyroid'
];

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const router = useRouter();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    age: '',
    gender: 'Male',
    height: '',
    weight: '',
    activityLevel: 'Moderate',
    conditions: [] as string[],
    climate: 'Moderate',
    waterGoal: '2000',
  });

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Profile saved!",
      description: "Setting up your personalized dashboard...",
    });
    // In a real app, call saveUserProfile
    setTimeout(() => router.push('/dashboard'), 1500);
  };

  const updateField = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleCondition = (condition: string) => {
    setFormData(prev => ({
      ...prev,
      conditions: prev.conditions.includes(condition)
        ? prev.conditions.filter(c => c !== condition)
        : [...prev.conditions, condition]
    }));
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-lg border-none shadow-2xl overflow-hidden">
        <div className="bg-primary h-2 w-full">
          <div 
            className="bg-secondary h-full transition-all duration-500 ease-in-out" 
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>

        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <div className="p-8 space-y-6">
              <div className="space-y-2">
                <div className="p-3 bg-primary/10 w-fit rounded-full">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">Basic Information</h2>
                <p className="text-muted-foreground">Let's start with the basics to personalize your experience.</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input id="age" type="number" placeholder="25" value={formData.age} onChange={(e) => updateField('age', e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label>Gender</Label>
                  <Select value={formData.gender} onValueChange={(v) => updateField('gender', v)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="height">Height (cm)</Label>
                  <Input id="height" type="number" placeholder="175" value={formData.height} onChange={(e) => updateField('height', e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input id="weight" type="number" placeholder="70" value={formData.weight} onChange={(e) => updateField('weight', e.target.value)} required />
                </div>
              </div>

              <Button type="button" onClick={handleNext} className="w-full rounded-xl py-6">
                Next <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="p-8 space-y-6">
              <div className="space-y-2">
                <div className="p-3 bg-primary/10 w-fit rounded-full">
                  <Activity className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">Activity & Health</h2>
                <p className="text-muted-foreground">Your activity level and conditions help us calculate water needs.</p>
              </div>

              <div className="space-y-4">
                <Label>Daily Activity Level</Label>
                <RadioGroup value={formData.activityLevel} onValueChange={(v) => updateField('activityLevel', v)} className="grid grid-cols-3 gap-4">
                  {['Low', 'Moderate', 'High'].map((level) => (
                    <div key={level}>
                      <RadioGroupItem value={level} id={level} className="peer sr-only" />
                      <Label
                        htmlFor={level}
                        className="flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                      >
                        <span className="text-sm font-medium">{level}</span>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-4">
                <Label>Health Conditions (Select all that apply)</Label>
                <div className="grid grid-cols-2 gap-2">
                  {CONDITIONS.map((c) => (
                    <div key={c} className="flex items-center space-x-2">
                      <Checkbox id={c} checked={formData.conditions.includes(c)} onCheckedChange={() => toggleCondition(c)} />
                      <Label htmlFor={c} className="text-sm font-normal">{c}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <Button type="button" variant="outline" onClick={handleBack} className="flex-1 rounded-xl py-6">
                  Back
                </Button>
                <Button type="button" onClick={handleNext} className="flex-[2] rounded-xl py-6">
                  Next <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="p-8 space-y-6">
              <div className="space-y-2">
                <div className="p-3 bg-primary/10 w-fit rounded-full">
                  <Thermometer className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">Climate & Goals</h2>
                <p className="text-muted-foreground">Final steps to tune your hydration plan.</p>
              </div>

              <div className="space-y-4">
                <Label>General Climate</Label>
                <RadioGroup value={formData.climate} onValueChange={(v) => updateField('climate', v)} className="grid grid-cols-3 gap-4">
                  {['Cold', 'Moderate', 'Hot'].map((c) => (
                    <div key={c}>
                      <RadioGroupItem value={c} id={c} className="peer sr-only" />
                      <Label
                        htmlFor={c}
                        className="flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                      >
                        <span className="text-sm font-medium">{c}</span>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="waterGoal">Daily Water Goal (ml)</Label>
                <div className="flex items-center gap-4">
                  <Input 
                    id="waterGoal" 
                    type="number" 
                    value={formData.waterGoal} 
                    onChange={(e) => updateField('waterGoal', e.target.value)} 
                    className="text-lg font-bold text-primary"
                  />
                  <Droplets className="h-6 w-6 text-blue-400" />
                </div>
                <p className="text-xs text-muted-foreground">We suggest ~2000ml based on average needs.</p>
              </div>

              <div className="flex gap-4">
                <Button type="button" variant="outline" onClick={handleBack} className="flex-1 rounded-xl py-6">
                  Back
                </Button>
                <Button type="submit" className="flex-[2] rounded-xl py-6 bg-secondary hover:bg-secondary/90">
                  Finish Setup
                </Button>
              </div>
            </div>
          )}
        </form>
      </Card>
    </div>
  );
}