// Simulated wearable data - In production, this would come from HealthKit/Google Fit/wearable APIs

export const generateMockWearableData = () => {
  const today = new Date();

  return {
    heartRate: {
      current: Math.floor(Math.random() * 20) + 60,
      resting: Math.floor(Math.random() * 10) + 55,
      max: Math.floor(Math.random() * 20) + 170,
      average: Math.floor(Math.random() * 15) + 70,
      history: generateHeartRateHistory(),
    },
    hrv: {
      current: Math.floor(Math.random() * 30) + 40,
      average: Math.floor(Math.random() * 20) + 50,
      trend: Math.random() > 0.5 ? 'up' : 'down',
      history: generateHRVHistory(),
    },
    sleep: {
      lastNight: {
        duration: (Math.random() * 2 + 6).toFixed(1),
        deep: (Math.random() * 1.5 + 1).toFixed(1),
        rem: (Math.random() * 1.5 + 1).toFixed(1),
        light: (Math.random() * 2 + 2).toFixed(1),
        awake: (Math.random() * 0.5 + 0.1).toFixed(1),
        quality: Math.floor(Math.random() * 30) + 70,
      },
      weekAverage: (Math.random() * 1.5 + 6.5).toFixed(1),
      history: generateSleepHistory(),
    },
    activity: {
      steps: Math.floor(Math.random() * 5000) + 5000,
      stepsGoal: 10000,
      calories: Math.floor(Math.random() * 500) + 1500,
      caloriesGoal: 2500,
      activeMinutes: Math.floor(Math.random() * 60) + 30,
      activeMinutesGoal: 60,
      distance: (Math.random() * 3 + 3).toFixed(1),
      floors: Math.floor(Math.random() * 10) + 5,
    },
    training: {
      lastWorkout: {
        type: ['Running', 'Cycling', 'Weight Training', 'HIIT', 'Swimming'][Math.floor(Math.random() * 5)],
        duration: Math.floor(Math.random() * 60) + 30,
        caloriesBurned: Math.floor(Math.random() * 300) + 200,
        averageHR: Math.floor(Math.random() * 30) + 120,
        maxHR: Math.floor(Math.random() * 20) + 160,
        date: new Date(today.setDate(today.getDate() - Math.floor(Math.random() * 2))),
      },
      weeklyWorkouts: Math.floor(Math.random() * 3) + 3,
      weeklyMinutes: Math.floor(Math.random() * 120) + 180,
      trainingLoad: Math.floor(Math.random() * 40) + 60,
    },
    recovery: {
      score: Math.floor(Math.random() * 30) + 70,
      readiness: Math.floor(Math.random() * 30) + 70,
      strain: Math.floor(Math.random() * 5) + 10,
      recommendation: getRecoveryRecommendation(),
    },
    bodyMetrics: {
      weight: (Math.random() * 10 + 70).toFixed(1),
      bodyFat: (Math.random() * 10 + 15).toFixed(1),
      muscleMass: (Math.random() * 5 + 35).toFixed(1),
      hydration: (Math.random() * 10 + 50).toFixed(1),
    },
  };
};

const generateHeartRateHistory = () => {
  const data = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toLocaleDateString('en-US', { weekday: 'short' }),
      resting: Math.floor(Math.random() * 10) + 55,
      average: Math.floor(Math.random() * 15) + 70,
      max: Math.floor(Math.random() * 20) + 150,
    });
  }
  return data;
};

const generateHRVHistory = () => {
  const data = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toLocaleDateString('en-US', { weekday: 'short' }),
      value: Math.floor(Math.random() * 30) + 40,
    });
  }
  return data;
};

const generateSleepHistory = () => {
  const data = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toLocaleDateString('en-US', { weekday: 'short' }),
      hours: (Math.random() * 2 + 6).toFixed(1),
      quality: Math.floor(Math.random() * 30) + 70,
    });
  }
  return data;
};

const getRecoveryRecommendation = () => {
  const recommendations = [
    {
      level: 'High',
      message: 'Your body is well-recovered. Great day for an intense workout!',
      workoutIntensity: 'high',
      color: '#10b981',
    },
    {
      level: 'Moderate',
      message: 'Consider a moderate workout. Focus on technique and form.',
      workoutIntensity: 'moderate',
      color: '#f59e0b',
    },
    {
      level: 'Low',
      message: 'Your body needs rest. Try light activity or active recovery.',
      workoutIntensity: 'low',
      color: '#ef4444',
    },
  ];
  return recommendations[Math.floor(Math.random() * recommendations.length)];
};

export const analyzeTrainingPhoto = (imageUri) => {
  // Simulated AI analysis - In production, this would use ML/AI APIs
  const analyses = [
    {
      form: 'Good',
      suggestions: [
        'Keep your back straight during the lift',
        'Engage your core more throughout the movement',
        'Consider widening your stance slightly',
      ],
      musclesWorked: ['Quadriceps', 'Glutes', 'Hamstrings', 'Core'],
      estimatedCalories: Math.floor(Math.random() * 200) + 100,
      intensity: 'Moderate to High',
    },
    {
      form: 'Excellent',
      suggestions: [
        'Great form! Maintain this technique',
        'You could increase weight for progressive overload',
        'Consider adding a pause at the bottom',
      ],
      musclesWorked: ['Chest', 'Triceps', 'Shoulders'],
      estimatedCalories: Math.floor(Math.random() * 150) + 80,
      intensity: 'High',
    },
    {
      form: 'Needs Improvement',
      suggestions: [
        'Focus on keeping your knees aligned with your toes',
        'Slow down the eccentric phase',
        'Reduce weight to perfect your form first',
      ],
      musclesWorked: ['Back', 'Biceps', 'Rear Deltoids'],
      estimatedCalories: Math.floor(Math.random() * 100) + 50,
      intensity: 'Moderate',
    },
  ];

  return analyses[Math.floor(Math.random() * analyses.length)];
};

export const getWorkoutSuggestions = (wearableData) => {
  const { recovery, training, sleep } = wearableData;

  const suggestions = [];

  if (recovery.score >= 80) {
    suggestions.push({
      type: 'High Intensity',
      name: 'HIIT Session',
      duration: '45 min',
      description: 'Your recovery is excellent! Push yourself with high-intensity intervals.',
      exercises: [
        { name: 'Warm-up', duration: '5 min' },
        { name: 'Burpees', sets: 4, reps: 15 },
        { name: 'Mountain Climbers', sets: 4, duration: '45s' },
        { name: 'Jump Squats', sets: 4, reps: 20 },
        { name: 'Box Jumps', sets: 4, reps: 12 },
        { name: 'Battle Ropes', sets: 4, duration: '30s' },
        { name: 'Cool-down', duration: '5 min' },
      ],
      intensity: 'high',
      color: '#ef4444',
    });
  } else if (recovery.score >= 60) {
    suggestions.push({
      type: 'Moderate Intensity',
      name: 'Strength Training',
      duration: '50 min',
      description: 'Good recovery level. Focus on building strength with moderate weights.',
      exercises: [
        { name: 'Warm-up', duration: '5 min' },
        { name: 'Squats', sets: 4, reps: 10 },
        { name: 'Bench Press', sets: 4, reps: 10 },
        { name: 'Rows', sets: 4, reps: 10 },
        { name: 'Lunges', sets: 3, reps: 12 },
        { name: 'Shoulder Press', sets: 3, reps: 10 },
        { name: 'Cool-down & Stretch', duration: '10 min' },
      ],
      intensity: 'moderate',
      color: '#f59e0b',
    });
  } else {
    suggestions.push({
      type: 'Active Recovery',
      name: 'Gentle Movement',
      duration: '30 min',
      description: 'Your body needs rest. Focus on light movement and recovery.',
      exercises: [
        { name: 'Light Walking', duration: '10 min' },
        { name: 'Yoga Flow', duration: '10 min' },
        { name: 'Foam Rolling', duration: '5 min' },
        { name: 'Stretching', duration: '5 min' },
      ],
      intensity: 'low',
      color: '#10b981',
    });
  }

  // Add sleep-based suggestion
  if (parseFloat(sleep.lastNight.duration) < 7) {
    suggestions.push({
      type: 'Sleep Recovery',
      name: 'Rest Priority',
      duration: '20 min',
      description: 'You\'re sleep deprived. Consider a power nap and light stretching.',
      exercises: [
        { name: 'Power Nap', duration: '15 min' },
        { name: 'Gentle Stretching', duration: '5 min' },
      ],
      intensity: 'rest',
      color: '#8b5cf6',
    });
  }

  return suggestions;
};
