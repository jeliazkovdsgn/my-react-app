# RecoverPro - iOS Wearable Recovery App

A comprehensive iOS app built with React Native and Expo that helps you recover, analyze data from your wearable, and optimize your workouts.

## Features

### Dashboard
- **Recovery Score** - AI-powered recovery assessment based on wearable data
- **Wearable Integration** - Connect with fitness trackers (Apple Watch, Garmin, etc.)
- **Real-time Stats** - Heart rate, HRV, sleep, and activity metrics
- **Daily Motivation** - Inspirational quotes to keep you motivated

### Recovery Tools

#### Breath Work
- Box Breathing - Navy SEAL technique for stress reduction
- 4-7-8 Breathing - Relaxation and sleep aid
- Wim Hof Method - Energy and immune system boost
- Alternate Nostril - Balance and focus
- Energizing Breath - Quick wake-up technique

#### Meditation
- Morning Mindfulness - Start your day with clarity
- Body Scan Recovery - Release tension and promote healing
- Pre-Workout Focus - Mental preparation for performance
- Sleep Preparation - Wind down for restful sleep
- Stress Relief - Release daily tension
- Custom Timers - Set your own meditation duration

#### Stretching
- Full Body Flow - Complete 20-minute routine
- Post-Workout Recovery - Essential post-training stretches
- Morning Mobility - Dynamic wake-up stretches
- Deep Flexibility - Advanced flexibility training
- Office Recovery - Quick stretches for desk workers

#### Sleep Tracking
- Sleep stage analysis (Deep, REM, Light, Awake)
- Weekly sleep trends
- Quality scoring
- Bedtime reminders
- Sleep improvement tips

### Workout Features

#### Training Photo Analysis
- Upload or capture workout photos
- AI-powered form analysis
- Muscle group identification
- Personalized improvement suggestions
- Calorie and intensity estimation

#### Workout Suggestions
- Recovery-based recommendations
- Personalized workout plans
- Exercise tracking with progress
- Adaptive intensity based on your data

#### Wearable Data
- Heart rate monitoring and trends
- HRV (Heart Rate Variability) tracking
- Activity metrics (steps, calories, active minutes)
- Body metrics (weight, body fat, muscle mass)
- Training load analysis

### Profile & Settings
- Achievement badges
- Progress tracking
- Device management
- Notification preferences
- Dark mode support

## Tech Stack

- **React Native** - Cross-platform mobile development
- **Expo** - Development and build tooling
- **React Navigation** - Screen navigation
- **Expo Linear Gradient** - Beautiful gradient effects
- **Expo Image Picker** - Photo upload functionality
- **Expo Haptics** - Tactile feedback
- **React Native SVG** - Vector graphics for charts
- **React Native Reanimated** - Smooth animations

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo CLI
- iOS Simulator or physical iOS device

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on iOS:
```bash
npm run ios
```

### Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.js
│   ├── Card.js
│   └── CircularProgress.js
├── data/               # Mock data and exercise definitions
│   ├── exercises.js
│   ├── quotes.js
│   └── wearableData.js
├── screens/            # App screens
│   ├── DashboardScreen.js
│   ├── RecoveryScreen.js
│   ├── WorkoutScreen.js
│   ├── ProfileScreen.js
│   ├── recovery/
│   │   ├── BreathWorkScreen.js
│   │   ├── MeditationScreen.js
│   │   ├── StretchingScreen.js
│   │   └── SleepScreen.js
│   └── workout/
│       ├── PhotoUploadScreen.js
│       ├── WorkoutSuggestionsScreen.js
│       └── WearableDataScreen.js
└── utils/              # Utility functions and theme
    └── theme.js
```

## Customization

### Theme
Edit `src/utils/theme.js` to customize:
- Color palette
- Typography
- Spacing
- Border radius
- Shadows

### Exercises & Quotes
Edit files in `src/data/` to:
- Add new breathing exercises
- Add meditation sessions
- Add stretching routines
- Add motivational quotes

## Future Enhancements

- Real HealthKit integration
- Apple Watch companion app
- Social features and challenges
- Workout history and analytics
- AI-powered coaching
- Integration with more wearable devices

## License

MIT License
