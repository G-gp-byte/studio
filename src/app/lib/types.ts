export type ActivityLevel = 'Low' | 'Moderate' | 'High';
export type ClimateType = 'Hot' | 'Moderate' | 'Cold';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  height: number;
  weight: number;
  activityLevel: ActivityLevel;
  healthConditions: string[];
  climate: ClimateType;
  dailyWaterGoal: number;
  createdAt: string;
}

export interface DailyLog {
  userId: string;
  date: string; // YYYY-MM-DD
  waterIntake: number; // in ml
  activityLevel: number; // e.g. steps or manual score
  sleepHours: number;
  mood?: string;
  symptoms?: string;
  energyLevel: 'Low' | 'Normal' | 'High';
  aiHealthStatus?: string;
  aiSuggestions?: string;
  aiDailyTip?: string;
}