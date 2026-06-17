export type WorkoutType = 
  | 'bodyweight'
  | 'weighted'
  | 'assisted'
  | 'negative'
  | 'scapular'
  | 'other';

export interface WorkoutSet {
  id: string;
  reps: number;
  weight?: number; // in kg, undefined for bodyweight
  rpe?: number; // 1-10
  notes?: string;
}

export interface WorkoutSession {
  id: string;
  date: Date;
  type: WorkoutType;
  sets: WorkoutSet[];
  notes?: string;
  duration?: number; // in seconds
}

export interface UserProgress {
  userId: string;
  maxBodyweightPullups: number;
  maxWeightedPullups: number; // max weight for 1 rep
  currentLevel: FitnessLevel;
  workoutHistory: WorkoutSession[];
  lastUpdated: Date;
}

export enum FitnessLevel {
  BEGINNER = 'beginner',
  NOVICE = 'novice',
  INTERMEDIATE = 'intermediate',
  ADVANCED = 'advanced',
  ELITE = 'elite',
  WEIGHTED_BEGINNER = 'weighted_beginner',
  WEIGHTED_INTERMEDIATE = 'weighted_intermediate',
  WEIGHTED_ADVANCED = 'weighted_advanced',
  WEIGHTED_ELITE = 'weighted_elite',
}

// Helper functions
export function calculateLevel(progress: UserProgress): FitnessLevel {
  const { maxBodyweightPullups, maxWeightedPullups } = progress;
  
  if (maxWeightedPullups > 0) {
    if (maxWeightedPullups >= 41) return FitnessLevel.WEIGHTED_ELITE;
    if (maxWeightedPullups >= 21) return FitnessLevel.WEIGHTED_ADVANCED;
    if (maxWeightedPullups >= 11) return FitnessLevel.WEIGHTED_INTERMEDIATE;
    return FitnessLevel.WEIGHTED_BEGINNER;
  } else {
    if (maxBodyweightPullups >= 31) return FitnessLevel.ELITE;
    if (maxBodyweightPullups >= 16) return FitnessLevel.ADVANCED;
    if (maxBodyweightPullups >= 6) return FitnessLevel.INTERMEDIATE;
    if (maxBodyweightPullups >= 1) return FitnessLevel.NOVICE;
    return FitnessLevel.BEGINNER;
  }
}

export function getLevelRequirements(level: FitnessLevel): { minReps: number; minWeight: number; maxWeight: number } {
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