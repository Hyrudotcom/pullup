import { View, Text, Button, StyleSheet, Modal, FlatList, Pressable, ActivityIndicator } from 'react-native';
import { useState, useEffect } from 'react';
import * as WorkoutService from '../src/services/workoutService';
import { WorkoutSet } from '../src/models/workout';

export default function WorkoutScreen() {
  const [progress, setProgress] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeWorkout, setActiveWorkout] = useState<any>(null);
  const [showSetModal, setShowSetModal] = useState(false);
  const [setReps, setSetReps] = useState('');
  const [setWeight, setSetWeight] = useState('');
  const [setRPE, setSetRPE] = useState('');

  // Load progress on mount
  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    setIsLoading(true);
    try {
      const p = await WorkoutService.WorkoutService.progress;
      setProgress(p);
      setActiveWorkout(await WorkoutService.WorkoutService.currentWorkout);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const startWorkout = () => {
    WorkoutService.WorkoutService.startWorkout('bodyweight');
    setActiveWorkout(WorkoutService.WorkoutService.currentWorkout);
  };

  const addSet = () => {
    const reps = parseInt(setReps, 10);
    const weight = setWeight ? parseFloat(setWeight) : undefined;
    const rpe = setRPE ? parseInt(setRPE, 10) : undefined;

    if (isNaN(reps) || reps <= 0) {
      alert('Please enter valid reps');
      return;
    }

    WorkoutService.WorkoutService.addSet({ reps, weight, rpe });
    setSetReps('');
    setSetWeight('');
    setSetRPE('');
    setShowSetModal(false);
  };

  const finishWorkout = async () => {
    try {
      await WorkoutService.WorkoutService.finishWorkout();
      setActiveWorkout(null);
      await loadProgress();
    } catch (e) {
      console.error(e);
      alert('Failed to finish workout');
    }
  };

  const renderSets = () => {
    if (!activeWorkout || !activeWorkout.sets || activeWorkout.sets.length === 0) {
      return <Text style={styles.emptySets}>No sets logged yet</Text>;
    }

    return (
      <FlatList
        data={activeWorkout.sets}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.setItem}>
            <Text style={styles.setText}>
              Set {activeWorkout.sets.indexOf(item) + 1}: {item.reps} reps
              {item.weight !== undefined ? ` +${item.weight}kg` : ''}
              {item.rpe !== undefined ? ` (RPE ${item.rpe})` : ''}
            </Text>
          </View>
        )}
        contentContainerStyle={styles.setsList}
      />
    );
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#ff0066" />
        <Text>Loading...</Text>
      </View>
    );
  }

  if (!progress) {
    return <View style={styles.container}><Text>Error loading progress</Text></View>;
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Pullup Pro</Text>
        <View style={styles.levelBadge}>
          <Text style={styles.levelText}>
            Level: {progress.currentLevel.replace('_', ' ').toUpperCase()}
          </Text>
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

      {/* Workout Controls */}
      {!activeWorkout ? (
        <View style={styles.buttonContainer}>
          <Button title="Start Workout" onPress={startWorkout} color="#ff0066" />
        </View>
      ) : (
        <View>
          <View style={styles.workoutHeader}>
            <Text style={styles.workoutTitle}>Workout in Progress</Text>
            <Text style={styles.workoutTime}>
              {/* Show elapsed time */}
              {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
            </Text>
          </View>
          
          {renderSets()}

          <View style={styles.buttonContainer}>
            <Button 
              title="Log Set" 
              onPress={() => setShowSetModal(true)} 
              color="#28a745"
            />
            <Button 
              title="Finish Workout" 
              onPress={finishWorkout} 
              color="#dc3545"
            />
          </View>
        </View>
      )}

      {/* Set Logging Modal */}
      <Modal transparent visible={showSetModal} animationType="fade">
        <View style={styles.modalBackground}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Log Set</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Reps</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., 8"
                keyboardType="numeric"
                value={setReps}
                onChangeText={setSetReps}
              />
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Weight (kg, optional)</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., 10.5"
                keyboardType="numeric"
                value={setWeight}
                onChangeText={setSetWeight}
              />
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>RPE (1-10, optional)</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., 8"
                keyboardType="numeric"
                value={setRPE}
                onChangeText={setSetRPE}
              />
            </View>
            
            <View style={styles.modalButtons}>
              <Button 
                title="Cancel" 
                onPress={() => setShowSetModal(false)}
                color="#6b6b6b"
              />
              <Button 
                title="Save Set" 
                onPress={addSet}
                color="#ff0066"
              />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// We need to import TextInput
import { TextInput } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  levelBadge: {
    backgroundColor: '#ff0066',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  levelText: {
    color: '#fff',
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statBox: {
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    width: 30,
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
  buttonContainer: {
    marginTop: 20,
  },
  workoutHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    padding: 10,
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
  },
  workoutTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  workoutTime: {
    fontSize: 16,
    color: '#666',
  },
  setsList: {
    marginBottom: 20,
  },
  setItem: {
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 8,
    elevation: 2,
  },
  setText: {
    fontSize: 16,
  },
  emptySets: {
    textAlign: 'center',
    color: '#999',
    fontStyle: 'italic',
    padding: 20,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
});
