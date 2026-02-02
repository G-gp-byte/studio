'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Droplets, Activity, Moon, Sun, 
  MessageSquare, Settings, User, 
  Plus, CheckCircle2, AlertTriangle, Lightbulb 
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { summarizeDailyHealth, SummarizeDailyHealthOutput } from '@/ai/flows/ai-summarize-daily-health';

export default function Dashboard() {
  const [waterIntake, setWaterIntake] = useState(1200);
  const [waterGoal] = useState(2500);
  const [aiAnalysis, setAiAnalysis] = useState<SummarizeDailyHealthOutput | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const { toast } = useToast();

  const addWater = (amount: number) => {
    setWaterIntake(prev => Math.min(prev + amount, waterGoal * 1.5));
    toast({
      title: "Hydrated!",
      description: `Added ${amount}ml of water.`,
    });
  };

  const runAiAnalysis = async () => {
    setLoadingAi(true);
    try {
      // Mock user profile for the AI flow
      const profile = {
        age: 28,
        gender: 'Male',
        height: 180,
        weight: 75,
        activityLevel: 'Moderate' as const,
        healthConditions: [],
        climate: 'Moderate' as const,
        dailyWaterGoal: 2500,
      };

      // Mock daily logs
      const dailyLogs = {
        waterIntake: waterIntake,
        activityLevel: 8500, // steps
        sleepHours: 7.5,
        mood: 'Happy',
        symptoms: 'None',
      };

      const result = await summarizeDailyHealth({ userProfile: profile, dailyLogs });
      setAiAnalysis(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "AI Analysis Failed",
        description: "Could not generate suggestions at this time."
      });
    } finally {
      setLoadingAi(false);
    }
  };

  useEffect(() => {
    runAiAnalysis();
  }, [waterIntake]);

  const waterPercent = Math.min((waterIntake / waterGoal) * 100, 100);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="p-6 bg-white shadow-sm flex items-center justify-between sticky top-0 z-10 rounded-b-3xl">
        <div>
          <h1 className="text-2xl font-bold text-primary">SmartVital</h1>
          <p className="text-sm text-muted-foreground">Good Morning, Alex!</p>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" className="rounded-full">
            <Settings className="h-5 w-5 text-muted-foreground" />
          </Button>
          <div className="h-10 w-10 bg-primary/20 rounded-full flex items-center justify-center">
            <User className="h-6 w-6 text-primary" />
          </div>
        </div>
      </header>

      <main className="p-6 space-y-6 max-w-2xl mx-auto">
        {/* Daily Summary AI Card */}
        <Card className="border-none shadow-lg bg-gradient-to-br from-primary to-secondary text-white">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="h-5 w-5" />
              <h2 className="font-bold text-lg">Daily AI Insight</h2>
            </div>
            {loadingAi ? (
              <div className="animate-pulse space-y-2">
                <div className="h-4 bg-white/20 rounded w-3/4"></div>
                <div className="h-4 bg-white/20 rounded w-1/2"></div>
              </div>
            ) : aiAnalysis ? (
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 mt-0.5 shrink-0" />
                  <p className="text-sm font-medium">{aiAnalysis.healthStatus}</p>
                </div>
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-5 w-5 mt-0.5 shrink-0" />
                  <p className="text-sm">{aiAnalysis.waterSuggestions}</p>
                </div>
                <div className="flex items-start gap-2 bg-white/10 p-2 rounded-lg">
                  <Lightbulb className="h-5 w-5 mt-0.5 shrink-0" />
                  <p className="text-xs">{aiAnalysis.dailyTips}</p>
                </div>
                <p className="text-[10px] opacity-60 italic">{aiAnalysis.disclaimer}</p>
              </div>
            ) : (
              <p className="text-sm opacity-80">Log more data to get AI insights.</p>
            )}
          </CardContent>
        </Card>

        {/* Water Intake Section */}
        <Card className="border-none shadow-md overflow-hidden">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <CardTitle className="text-lg flex items-center gap-2">
                <Droplets className="h-5 w-5 text-blue-500" />
                Hydration
              </CardTitle>
              <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                {Math.round(waterPercent)}%
              </Badge>
            </div>
            <CardDescription>{waterIntake}ml of {waterGoal}ml goal</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Progress value={waterPercent} className="h-3 bg-blue-50" />
            
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              <Button 
                onClick={() => addWater(250)} 
                variant="outline" 
                className="flex-col h-20 w-24 shrink-0 rounded-2xl border-blue-100 hover:bg-blue-50"
              >
                <Plus className="h-4 w-4 mb-1 text-blue-500" />
                <span className="font-bold">250ml</span>
                <span className="text-[10px] text-muted-foreground">Glass</span>
              </Button>
              <Button 
                onClick={() => addWater(500)} 
                variant="outline" 
                className="flex-col h-20 w-24 shrink-0 rounded-2xl border-blue-100 hover:bg-blue-50"
              >
                <Plus className="h-4 w-4 mb-1 text-blue-500" />
                <span className="font-bold">500ml</span>
                <span className="text-[10px] text-muted-foreground">Bottle</span>
              </Button>
              <Button 
                onClick={() => addWater(750)} 
                variant="outline" 
                className="flex-col h-20 w-24 shrink-0 rounded-2xl border-blue-100 hover:bg-blue-50"
              >
                <Plus className="h-4 w-4 mb-1 text-blue-500" />
                <span className="font-bold">750ml</span>
                <span className="text-[10px] text-muted-foreground">Large</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Health Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="border-none shadow-sm">
            <CardContent className="p-4 flex flex-col items-center text-center">
              <div className="p-3 bg-orange-100 rounded-2xl mb-2">
                <Activity className="h-6 w-6 text-orange-600" />
              </div>
              <p className="text-sm font-bold">8,542</p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Steps</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm">
            <CardContent className="p-4 flex flex-col items-center text-center">
              <div className="p-3 bg-indigo-100 rounded-2xl mb-2">
                <Moon className="h-6 w-6 text-indigo-600" />
              </div>
              <p className="text-sm font-bold">7.5h</p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Sleep</p>
            </CardContent>
          </Card>
        </div>

        {/* Daily Tip Card */}
        <Card className="border-none shadow-sm bg-accent/10 border-l-4 border-l-primary">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <Lightbulb className="h-4 w-4 text-primary" />
              <span className="text-xs font-bold text-primary uppercase">Quick Tip</span>
            </div>
            <p className="text-sm italic">"Try to drink 500ml of water right after waking up to boost your metabolism."</p>
          </CardContent>
        </Card>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-muted p-4 flex justify-around items-center z-50 rounded-t-3xl shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
        <Button variant="ghost" className="flex-col gap-1 text-primary">
          <Sun className="h-6 w-6" />
          <span className="text-[10px] font-bold">Daily</span>
        </Button>
        <Button variant="ghost" className="flex-col gap-1 text-muted-foreground">
          <Activity className="h-6 w-6" />
          <span className="text-[10px] font-medium">Activity</span>
        </Button>
        <Button className="h-14 w-14 rounded-full -mt-10 shadow-lg bg-primary hover:bg-primary/90 text-white">
          <Plus className="h-8 w-8" />
        </Button>
        <Button variant="ghost" className="flex-col gap-1 text-muted-foreground">
          <Droplets className="h-6 w-6" />
          <span className="text-[10px] font-medium">Water</span>
        </Button>
        <Button variant="ghost" className="flex-col gap-1 text-muted-foreground">
          <User className="h-6 w-6" />
          <span className="text-[10px] font-medium">Profile</span>
        </Button>
      </nav>
    </div>
  );
}