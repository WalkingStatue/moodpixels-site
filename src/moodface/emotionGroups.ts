import type { EmotionName } from './types';

/** Human-readable label for each emotion. */
export const emotionLabels: Record<EmotionName, string> = {
  normal: 'Normal',
  happy: 'Happy',
  excited: 'Excited',
  changeable: 'Changeable',
  lowEnergy: 'Low energy',
  depressed: 'Depressed',
  anxious: 'Anxious',
  grumpy: 'Grumpy',
  apathetic: 'Apathetic',
  calm: 'Calm',
  good: 'Good',
  energetic: 'Energetic',
  dynamic: 'Dynamic',
  frisky: 'Frisky',
  confident: 'Confident',
  assertive: 'Assertive',
  flirtatious: 'Flirtatious',
  inLove: 'In love',
  bashful: 'Bashful',
  sleepy: 'Sleepy',
  exhausted: 'Exhausted',
  irritated: 'Irritated',
  ashamed: 'Ashamed',
  guilty: 'Guilty',
  lonely: 'Lonely',
  sad: 'Sad',
  miserable: 'Miserable',
};

/** Emotions grouped the way moodColors.ts groups their hues. */
export const emotionGroups: { title: string; emotions: EmotionName[] }[] = [
  { title: 'Baseline', emotions: ['normal', 'apathetic', 'confident'] },
  { title: 'Positive', emotions: ['good', 'happy', 'excited', 'energetic', 'dynamic', 'calm', 'frisky', 'assertive'] },
  { title: 'Affection', emotions: ['inLove', 'flirtatious', 'bashful'] },
  { title: 'Low energy', emotions: ['sleepy', 'exhausted', 'lowEnergy'] },
  { title: 'Unsettled', emotions: ['changeable', 'anxious', 'ashamed', 'guilty'] },
  { title: 'Anger', emotions: ['grumpy', 'irritated'] },
  { title: 'Sadness', emotions: ['sad', 'lonely', 'depressed', 'miserable'] },
];
