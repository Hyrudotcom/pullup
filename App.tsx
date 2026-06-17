import { ExpoRoot } from 'expo-router';
import { useEffect } from 'react';
import * as WorkoutService from './src/services/workoutService';

export default function App() {
  useEffect(() => {
    WorkoutService.WorkoutService.initialize().catch(console.error);
  }, []);

  return <ExpoRoot />;
}