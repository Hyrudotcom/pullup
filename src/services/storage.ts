import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProgress, WorkoutSession } from '../models/workout';

const STORAGE_KEY = '@PullupPro:userProgress';

export class StorageService {
  static async saveProgress(progress: UserProgress): Promise<void> {
    try {
      const jsonValue = JSON.stringify(progress);
      await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
    } catch (e) {
      console.warn('Failed to save progress:', e);
    }
  }

  static async loadProgress(): Promise<UserProgress | null> {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (e) {
      console.warn('Failed to load progress:', e);
      return null;
    }
  }

  static async saveWorkoutSession(session: WorkoutSession): Promise<void> {
    try {
      const progress = await this.loadProgress();
      if (progress) {
        progress.workoutHistory.push(session);
        progress.lastUpdated = new Date();
        await this.saveProgress(progress);
      }
    } catch (e) {
      console.warn('Failed to save workout session:', e);
    }
  }

  static async clearAll(): Promise<void> {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.warn('Failed to clear storage:', e);
    }
  }
}