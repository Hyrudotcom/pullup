import { View, Text, StyleSheet, Button, FlatList, Switch, ActivityIndicator } from 'react-native';
import { useState, useEffect } from 'react';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Mock reminder data
const mockReminders = [
  { id: '1', title: 'Monday Workout', time: '07:00', days: ['Mon', 'Wed', 'Fri'], enabled: true },
  { id: '2', title: 'Evening Stretch', time: '20:00', days: ['Daily'], enabled: false },
];

export default function RemindersScreen() {
  const [reminders, setReminders] = useState(mockReminders);
  const [isLoading, setIsLoading] = useState(true);
  const [notificationPermission, setNotificationPermission] = useState(null);

  useEffect(() => {
    (async () => {
      setIsLoading(true);
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      setNotificationPermission(finalStatus);
      setIsLoading(false);
    })();
  }, []);

  const askToEnableNotifications = () => {
    Notifications.requestPermissionsAsync();
  };

  const toggleReminder = (id: string) => {
    setReminders(prev =>
      prev.map(r =>
        r.id === id ? { ...r, enabled: !r.enabled } : r
      )
    );
    // In a real app, you would schedule/cancel the notification here
  };

  const deleteReminder = (id: string) => {
    setReminders(prev => prev.filter(r => r.id !== id));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Workout Reminders</Text>
        <Text style={styles.headerSubtitle}>
          Never miss a workout session
        </Text>
      </View>

      {/* Notification Permission Status */}
      {notificationPermission === null && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="small" color="#ff0066" />
          <Text>Checking permissions...</Text>
        </View>
      )}
      {notificationPermission === undefined && (
        <View style={styles.permissionBox}>
          <Text style={styles.permissionText}>
            We'll send you reminders for your workouts. Enable notifications?
          </Text>
          <Button title="Enable Notifications" onPress={askToEnableNotifications} color="#ff0066" />
        </View>
      )}
      {notificationPermission === 'denied' && (
        <View style={styles.permissionBox}>
          <Text style={styles.permissionText}>
            Notification permission denied. You won't receive reminders.
          </Text>
          <Button title="Re-enable" onPress={askToEnableNotifications} color="#ff0066" />
        </View>
      )}

      {/* Add Reminder Button */}
      {notificationPermission === 'granted' && (
        <View style={styles.buttonContainer}>
          <Button title="Add Reminder" onPress={() => { /* Navigate to add reminder screen */ }} color="#ff0066" />
        </View>
      )}

      {/* Reminders List */}
      <View style={styles.listContainer}>
        {reminders.length === 0 ? (
          <Text style={styles.emptyState}>No reminders set yet</Text>
        ) : (
          <FlatList
            data={reminders}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.reminderItem}>
                <View style={styles.reminderInfo}>
                  <Text style={styles.reminderTitle}>{item.title}</Text>
                  <Text style={styles.reminderDetails}>
                    {item.time} • {item.days.join(', ')}
                  </Text>
                </View>
                <Switch
                  value={item.enabled}
                  onValueChange={() => toggleReminder(item.id)}
                  thumbColor={item.enabled ? '#f5dd4b' : '#f4f3f4'}
                  trackColor={{ false: '#767577', true: '#81b0ff' }}
                />
              </View>
            )}
            contentContainerStyle={styles.remindersList}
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
  },
  header: {
    padding: 24,
    backgroundColor: '#f8f9fa',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  loadingContainer: {
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  permissionBox: {
    backgroundColor: '#fff3cd',
    borderRadius: 12,
    padding: 16,
    margin: 16,
  },
  permissionText: {
    fontSize: 16,
    color: '#856404',
    marginBottom: 12,
  },
  buttonContainer: {
    padding: 16,
  },
  listContainer: {
    flex: 1,
  },
  remindersList: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  reminderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  reminderInfo: {
    flex: 2,
  },
  reminderTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  reminderDetails: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  emptyState: {
    textAlign: 'center',
    color: '#999',
    fontStyle: 'italic',
    padding: 40,
  },
});
