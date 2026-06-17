import { Tabs } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useColorScheme } from 'react-native';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#ff0066',
        tabBarInactiveTintColor: '#6b6b6b',
        tabBarStyle: {
          backgroundColor: '#fff',
          height: 60,
          paddingTop: 5,
          elevation: 0,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
        },
      }}
    >
      {/* Each tab is defined by a file in the app/(tabs) directory */}
      {/* We set the tabBarIcon and tabBarLabel via route.config in each file */}
      {/* For simplicity, we'll define them here using the route names */}
      {/* The route names correspond to the file names: workout, progress, etc. */}
    </Tabs>
  );
}

// We'll define the tab options using route.config in each screen file.
// But expo-router doesn't support that directly. Instead, we can use the
// 'options' prop in Tabs.screen for each route, but we need to know the routes.
//
// Alternative: We can define the tabs imperatively by importing each screen
// and setting options. Let's do that.

import WorkoutScreen from './workout';
import ProgressScreen from './progress';
import VideosScreen from './videos';
import RemindersScreen from './reminders';
import SocialScreen from './social';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#ff0066',
        tabBarInactiveTintColor: '#6b6b6b',
        tabBarStyle: {
          backgroundColor: '#fff',
          height: 60,
          paddingTop: 5,
          elevation: 0,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="workout"
        component={WorkoutScreen}
        options={{
          tabBarLabel: 'Workout',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="pull-up" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="progress"
        component={ProgressScreen}
        options={{
          tabBarLabel: 'Progress',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="chart-line" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="videos"
        component={VideosScreen}
        options={{
          tabBarLabel: 'Videos',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="video" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="reminders"
        component={RemindersScreen}
        options={{
          tabBarLabel: 'Reminders',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="bell" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="social"
        component={SocialScreen}
        options={{
          tabBarLabel: 'Social',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="account-group" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}