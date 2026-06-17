import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { useState, useEffect } from 'react';
import * as WorkoutService from '../src/services/workoutService';
import { WorkoutSession } from '../src/models/workout';

export default function ProgressScreen() {
  const [progress, setProgress] = useState<any>(null);
  const [recentWorkouts, setRecentWorkouts] = useState<WorkoutSession[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const p = await WorkoutService.WorkoutService.progress;
      setProgress(p);
      
      // Get recent workouts (last 5)
      const history = p?.workoutHistory || [];
      const recent = history
        .slice()
        .sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 5);
      setRecentWorkouts(recent);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#ff0066" />
      </View>
    );
  }

  if (!progress) {
    return <View style={styles.container}><Text>Error loading progress</Text></View>;
  }

  const { current, next, progressToNext } = WorkoutService.WorkoutService.getLevelProgress();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Your Progress</Text>
      </View>

      {/* Level Progress */}
      <View style={styles.levelCard}>
        <Text style={styles.levelTitle}>Current Level</Text>
        <Text style={styles.levelValue}>
          {current.replace('_', ' ').toUpperCase()}
        </Text>
        {next && (
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBarBackground}>
              <View style={[styles.progressBarFill, { width: `${progressToNext}%` }]} />
            </View>
            <Text style={styles.progressText}>
              {progressToNext}% to {next.replace('_', ' ').toUpperCase()}
            </Text>
          </View>
        </View>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Max Bodyweight</Text>
          <Text style={styles.statValue}>{progress.maxBodyweightPullups} reps</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Max Weighted</Text>
          <Text style={styles.statValue}>
            {progress.maxWeightedPullups > 0 ? `${progress.maxWeightedPullups}kg` : '0kg'}
          </Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Total Workouts</Text>
          <Text style={styles.statValue}>{progress.workoutHistory.length}</Text>
        </View>
      </View>

      {/* Recent Workouts */}
      <View style={styles.sectionContainer}>
        <Text style={styles.sectionTitle}>Recent Workouts</Text>
        {recentWorkouts.length === 0 ? (
          <Text style={styles.emptyState}>No workouts yet</Text>
        ) : (
          <FlatList
            data={recentWorkouts}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.workoutItem}>
                <View style={styles.workoutInfo}>
                  <Text style={styles.workoutType}>{item.type}</Text>
                  <Text style={styles.workoutDate}>
                    {new Date(item.date).toLocaleDateString()}
                  </Text>
                </View>
                <View style={styles.workoutStats}>
                  <Text style={styles.statText}>
                    {item.sets.reduce((sum: number, s: any) => sum + s.reps, 0)} reps
                  </Text>
                  {item.sets.some((s: any) => s.weight !== undefined) && (
                    <Text style={styles.statText}>
                      Max: {Math.max(...item.sets.map((s: any) => s.weight || 0))}kg
                    </Text>
                  )}
                </View>
              </View>
            )}
            contentContainerStyle={styles.workoutsList}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  header: {
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  levelCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  levelTitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  levelValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ff0066',
    marginBottom: 16,
  },
  progressBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: '#e9ecef',
    borderRadius: 4,
    flex: 1,
    marginRight: 12,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#ff0066',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: '#666',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statBox: {
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 12,
    width: 90,
    elevation: 2,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  sectionContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  emptyState: {
    textAlign: 'center',
    color: '#999',
    fontStyle: 'italic',
    padding: 40,
  },
  workoutsList: {
    paddingVertical: 8,
  },
  workoutItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  workoutInfo: {
    flex: 2,
  },
  workoutType: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  workoutDate: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  workoutStats: {
    flex: 1,
    alignItems: 'flex-end',
  },
  statText: {
    fontSize: 14,
    color: '#666',
  },
});
