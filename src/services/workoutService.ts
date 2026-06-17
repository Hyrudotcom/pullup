import { WorkoutSession, WorkoutSet, UserProgress, FitnessLevel, calculateLevel } from '../models/workout';
import { StorageService } from './storage';

export class WorkoutService {
  private static _progress: UserProgress | null = null;
  private static _currentWorkout: WorkoutSession | null = null;

  // Initialize progress from storage
  static async initialize() {
    const saved = await StorageService.loadProgress();
    if (saved) {
      this._progress = saved;
    } else {
      // Create new progress
      this._progress = {
        userId: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        maxBodyweightPullups: 0,
        maxWeightedPullups: 0,
        currentLevel: FitnessLevel.BEGINNER,
        workoutHistory: [],
        lastUpdated: new Date(),
      };
      await this.saveProgress();
    }
  }

  static get progress(): UserProgress | null {
    return this._progress;
  }

  static get currentWorkout(): WorkoutSession | null {
    return this._currentWorkout;
  }

  static saveProgress = async (): Promise<void> => {
    if (this._progress) {
      await StorageService.saveProgress(this._progress);
    }
  };

  static startWorkout = (type: WorkoutSession['type']): void => {
    this._currentWorkout = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      date: new Date(),
      type,
      sets: [],
    };
  };

  static addSet = (set: Omit<WorkoutSet, 'id'>): void => {
    if (!this._currentWorkout) {
      throw new Error('No active workout');
    }
    const newSet = { ...set, id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}` };
    this._currentWorkout.sets.push(newSet);
  };

  static finishWorkout = async (notes?: string): Promise<WorkoutSession> => {
    if (!this._currentWorkout) {
      throw new Error('No active workout');
    }

    const finished = {
      ...this._currentWorkout,
      notes,
      duration: Date.now() - this._currentWorkout.date.getTime(),
    };

    // Add to history
    if (this._progress) {
      this._progress.workoutHistory.push(finished);
      this._progress.lastUpdated = new Date();
      
      // Update max stats
      this.updateMaxStats(finished);
      
      // Save progress
      await this.saveProgress();
    }

    // Save workout session separately (optional)
    await StorageService.saveWorkoutSession(finished);

    // Clear current workout
    this._currentWorkout = null;

    return finished;
  };

  static cancelWorkout = (): void => {
    this._currentWorkout = null;
  };

  private static updateMaxStats = (session: WorkoutSession): void => {
    if (!this._progress) return;

    // Max bodyweight pullups
    const bodyweightSets = session.sets.filter(s => s.weight === undefined);
    if (bodyweightSets.length > 0) {
      const maxReps = Math.max(...bodyweightSets.map(s => s.reps));
      if (maxReps > this._progress.maxBodyweightPullups) {
        this._progress.maxBodyweightPullups = maxReps;
      }
    }

    // Max weighted pullups
    const weightedSets = session.sets.filter(s => s.weight !== undefined);
    if (weightedSets.length > 0) {
      const maxWeight = Math.max(...weightedSets.map(s => s.weight!));
      if (maxWeight > this._progress.maxWeightedPullups) {
        this._progress.maxWeightedPullups = maxWeight;
      }
    }

    // Update level
    this._progress.currentLevel = calculateLevel(this._progress);
  };

  static getLevelProgress = (): { current: FitnessLevel; next: FitnessLevel | null; progressToNext: number } => {
    if (!this._progress) {
      return { current: FitnessLevel.BEGINNER, next: FitnessLevel.NOVICE, progressToNext: 0 };
    }

    const { maxBodyweightPullups, maxWeightedPullups } = this._progress;
    const current = this._progress.currentLevel;
    
    // Determine next level
    const levels = [
      FitnessLevel.BEGINNER,
      FitnessLevel.NOVICE,
      FitnessLevel.INTERMEDIATE,
      FitnessLevel.ADVANCED,
      FitnessLevel.ELITE,
      FitnessLevel.WEIGHTED_BEGINNER,
      FitnessLevel.WEIGHTED_INTERMEDIATE,
      FitnessLevel.WEIGHTED_ADVANCED,
      FitnessLevel.WEIGHTED_ELITE,
    ];

    const currentIndex = levels.indexOf(current);
    const next = currentIndex < levels.length - 1 ? levels[currentIndex + 1] : null;

    // Calculate progress to next level (0-100)
    let progressToNext = 0;
    if (next) {
      const { minReps: currMin, minWeight: currMinW } = getLevelRequirements(current);
      const { minReps: nextMin, minWeight: nextMinW } = getLevelRequirements(next);

      if (maxWeightedPullups > 0) {
        // Weighted progression
        const weightRange = nextMinW - currMinW;
        const currentWeight = maxWeightedPullups - currMinW;
        progressToNext = Math.min(100, Math.max(0, (currentWeight / weightRange) * 100));
      } else {
        // Bodyweight progression
        const repRange = nextMin - currMin;
        const currentReps = maxBodyweightPullups - currMin;
        progressToNext = Math.min(100, Math.max(0, (currentReps / repRange) * 100));
      }
    }

    return { current, next, progressToNext: Math.round(progressToNext) };
  };
}

// Helper function imported from workout.ts
function getLevelRequirements(level: FitnessLevel): { minReps: number; minWeight: number; maxWeight: number } {
  // This is a duplicate - in real code we'd import it, but for simplicity we'll copy
  switch (level) {
    case FitnessLevel.BEGINNER: return { minReps: 0, minWeight: 0, maxWeight: 0 };
    case FitnessLevel.NOVICE: return { minReps: 1, minWeight: 0, maxWeight: 0 };
    case FitnessLevel.INTERMEDIATE: return { minReps: 6, minWeight: 0, maxWeight: 0 };
    case FitnessLevel.ADVANCED: return { minReps: 16, minWeight: 0, maxWeight: 0 };
    case FitnessLevel.ELITE: return { minReps: 31, minWeight: 0, maxWeight: 0 };
    case FitnessLevel.WEIGHTED_BEGINNER: return { minReps: 0, minWeight: 0, maxWeight: 10 };
    case FitnessLevel.WEIGHTED_INTERMEDIATE: return { minReps: 0, minWeight: 11, maxWeight: 20 };
    case FitnessLevel.WEIGHTED_ADVANCED: return { minReps: 0, minWeight: 21, maxWeight: 40 };
    case FitnessLevel.WEIGHTED_ELITE: return { minReps: 0, minWeight: 41, maxWeight: 100 };
    default: return { minReps: 0, minWeight: 0, maxWeight: 0 };
  }
}