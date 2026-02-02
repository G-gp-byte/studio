'use server';
/**
 * @fileOverview AI-powered daily health summary flow.
 *
 * - summarizeDailyHealth - A function that generates a personalized daily health summary.
 * - SummarizeDailyHealthInput - The input type for the summarizeDailyHealth function.
 * - SummarizeDailyHealthOutput - The return type for the summarizeDailyHealth function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeDailyHealthInputSchema = z.object({
  userProfile: z.object({
    age: z.number().describe('The user\'s age.'),
    gender: z.string().describe('The user\'s gender.'),
    height: z.number().describe('The user\'s height in cm.'),
    weight: z.number().describe('The user\'s weight in kg.'),
    activityLevel: z
      .enum(['Low', 'Moderate', 'High'])
      .describe('The user\'s activity level.'),
    healthConditions: z
      .array(z.string())
      .describe('The user\'s health conditions.'),
    climate: z
      .enum(['Hot', 'Moderate', 'Cold'])
      .describe('The user\'s climate type.'),
    dailyWaterGoal: z
      .number()
      .describe('The user\'s daily water intake goal in ml.'),
  }).describe('The user profile data'),
  dailyLogs: z.object({
    waterIntake: z.number().describe('The user\'s water intake in ml.'),
    activityLevel: z
      .number()
      .describe('The user\'s activity level (e.g., steps).'),
    sleepHours: z.number().describe('The user\'s sleep duration in hours.'),
    mood: z.string().optional().describe('The user\'s mood.'),
    symptoms: z.string().optional().describe('Any symptoms the user is experiencing.'),
  }).describe('The user\'s daily activity logs.'),
}).describe('Input parameters for summarizing daily health');

export type SummarizeDailyHealthInput = z.infer<typeof SummarizeDailyHealthInputSchema>;

const SummarizeDailyHealthOutputSchema = z.object({
  healthStatus: z.string().describe('A summary of the user\'s health status for the day.'),
  waterSuggestions: z.string().describe('Suggestions for water intake adjustments.'),
  dailyTips: z.string().describe('General health improvement tips for the day.'),
  disclaimer: z.string().describe('A disclaimer indicating this is not a medical diagnosis.'),
}).describe('Output containing the daily health summary, water suggestions, and tips.');

export type SummarizeDailyHealthOutput = z.infer<typeof SummarizeDailyHealthOutputSchema>;

export async function summarizeDailyHealth(input: SummarizeDailyHealthInput): Promise<SummarizeDailyHealthOutput> {
  return summarizeDailyHealthFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeDailyHealthPrompt',
  input: {schema: SummarizeDailyHealthInputSchema},
  output: {schema: SummarizeDailyHealthOutputSchema},
  prompt: `You are an AI health assistant that provides personalized daily health summaries.

  Analyze the user's profile and daily logs to provide a concise health status, water suggestions, and daily tips.

  User Profile:
  Age: {{{userProfile.age}}}
  Gender: {{{userProfile.gender}}}
  Height: {{{userProfile.height}}} cm
  Weight: {{{userProfile.weight}}} kg
  Activity Level: {{{userProfile.activityLevel}}}
  Health Conditions: {{#each userProfile.healthConditions}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Climate: {{{userProfile.climate}}}
  Daily Water Goal: {{{userProfile.dailyWaterGoal}}} ml

  Daily Logs:
  Water Intake: {{{dailyLogs.waterIntake}}} ml
  Activity Level: {{{dailyLogs.activityLevel}}}
  SleepHours: {{{dailyLogs.sleepHours}}}
  Mood: {{{dailyLogs.mood}}}
  Symptoms: {{{dailyLogs.symptoms}}}

  Instructions:
  1. Health Status: Summarize the user's overall health status for the day (e.g., "Your health looks normal today," "Slight dehydration detected," "Your activity is low compared to your profile").
  2. Water Suggestions: Provide specific water intake suggestions based on their data (e.g., "Increase water intake by 400 ml today," "Avoid excess water due to kidney condition").
  3. Daily Tips: Give one or two actionable health improvement tips (e.g., hydration reminders, health improvement suggestions).
  4. Disclaimer: Always include the disclaimer: "This is not a medical diagnosis."

  Output:
  Health Status: {{healthStatus}}
  Water Suggestions: {{waterSuggestions}}
  Daily Tips: {{dailyTips}}
  Disclaimer: This is not a medical diagnosis.
  `,
});

const summarizeDailyHealthFlow = ai.defineFlow(
  {
    name: 'summarizeDailyHealthFlow',
    inputSchema: SummarizeDailyHealthInputSchema,
    outputSchema: SummarizeDailyHealthOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
