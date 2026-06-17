# Pullup Pro (React Native/Expo Version)

A cross-platform mobile app designed to help users progress from 0 pull-ups to weighted pull-ups up to 100kg.

## Features

- **Workout Tracking**: Log bodyweight and weighted pull-up sessions with sets, reps, and weight
- **Progress Monitoring**: View your progress over time with stats and level advancements
- **Exercise Library**: Access instructional videos for proper form and progression techniques
- **Workout Reminders**: Set customizable reminders to stay consistent with your training
- **Community Features**: Share achievements, ask questions, and get tips from fellow users
- **Personalized Plans**: Adaptive workout plans based on your current fitness level

## Requirements

- Node.js (>=14)
- npm or yarn
- Expo Go app (for testing on device) or emulator/simulator

## Getting Started

1. Clone the repository
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm start
   ```
5. Scan the QR code with the Expo Go app (iOS/Android) or run on emulator/simulator:
   - `a` for Android emulator
   - `i` for iOS simulator
   - `w` for web

## Project Structure

```
pulluppro/
├── App.tsx                 # App entry point
├── app/(tabs)/             # Tab navigation screens
│   ├── _layout.tsx         # Tab bar configuration
│   ├── workout.tsx         # Workout tracking screen
│   ├── progress.tsx        # Progress and statistics
│   ├── videos.tsx          # Exercise video library
│   ├── reminders.tsx       # Workout reminders
│   └── social.tsx          # Community feed
├── src/
│   ├── models/             # TypeScript interfaces and types
│   └── services/           # Business logic and data persistence
├── assets/                 # Images, icons, etc.
└── package.json            # Dependencies and scripts
```

## Data Persistence

The app uses AsyncStorage to save user progress and workout history locally on the device.

## Extending the App

- Add more workout types in `src/models/workout.ts`
- Add video data by modifying the mock data in `videos.tsx` or connecting to an API
- Enhance social features with a backend service
- Implement actual workout plan generation based on fitness level

## License

This project is for educational purposes. Feel free to modify and use it as you see fit.

---

Created with ❤️ for fitness enthusiasts