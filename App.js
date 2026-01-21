import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

// Screens
import DashboardScreen from './src/screens/DashboardScreen';
import RecoveryScreen from './src/screens/RecoveryScreen';
import WorkoutScreen from './src/screens/WorkoutScreen';
import ProfileScreen from './src/screens/ProfileScreen';

// Recovery Subscreens
import BreathWorkScreen from './src/screens/recovery/BreathWorkScreen';
import MeditationScreen from './src/screens/recovery/MeditationScreen';
import StretchingScreen from './src/screens/recovery/StretchingScreen';
import SleepScreen from './src/screens/recovery/SleepScreen';

// Workout Subscreens
import PhotoUploadScreen from './src/screens/workout/PhotoUploadScreen';
import WorkoutSuggestionsScreen from './src/screens/workout/WorkoutSuggestionsScreen';
import WearableDataScreen from './src/screens/workout/WearableDataScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const theme = {
  dark: true,
  colors: {
    primary: '#6366f1',
    background: '#0f0f1a',
    card: '#1a1a2e',
    text: '#ffffff',
    border: '#2d2d44',
    notification: '#ef4444',
  },
};

function RecoveryStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#1a1a2e' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen
        name="RecoveryMain"
        component={RecoveryScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="BreathWork" component={BreathWorkScreen} options={{ title: 'Breath Work' }} />
      <Stack.Screen name="Meditation" component={MeditationScreen} options={{ title: 'Meditation' }} />
      <Stack.Screen name="Stretching" component={StretchingScreen} options={{ title: 'Stretching' }} />
      <Stack.Screen name="Sleep" component={SleepScreen} options={{ title: 'Sleep Recovery' }} />
    </Stack.Navigator>
  );
}

function WorkoutStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#1a1a2e' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen
        name="WorkoutMain"
        component={WorkoutScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="PhotoUpload" component={PhotoUploadScreen} options={{ title: 'Upload Training' }} />
      <Stack.Screen name="WorkoutSuggestions" component={WorkoutSuggestionsScreen} options={{ title: 'Today\'s Workout' }} />
      <Stack.Screen name="WearableData" component={WearableDataScreen} options={{ title: 'Wearable Data' }} />
    </Stack.Navigator>
  );
}

function DashboardStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#1a1a2e' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen
        name="DashboardMain"
        component={DashboardScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <View style={styles.container}>
      <NavigationContainer theme={theme}>
        <StatusBar style="light" />
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;

              if (route.name === 'Dashboard') {
                iconName = focused ? 'home' : 'home-outline';
              } else if (route.name === 'Recovery') {
                iconName = focused ? 'heart' : 'heart-outline';
              } else if (route.name === 'Workout') {
                iconName = focused ? 'fitness' : 'fitness-outline';
              } else if (route.name === 'Profile') {
                iconName = focused ? 'person' : 'person-outline';
              }

              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#6366f1',
            tabBarInactiveTintColor: '#6b7280',
            tabBarStyle: {
              backgroundColor: '#1a1a2e',
              borderTopColor: '#2d2d44',
              borderTopWidth: 1,
              paddingBottom: 8,
              paddingTop: 8,
              height: 88,
            },
            tabBarLabelStyle: {
              fontSize: 12,
              fontWeight: '500',
            },
            headerShown: false,
          })}
        >
          <Tab.Screen name="Dashboard" component={DashboardStack} />
          <Tab.Screen name="Recovery" component={RecoveryStack} />
          <Tab.Screen name="Workout" component={WorkoutStack} />
          <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f1a',
  },
});
