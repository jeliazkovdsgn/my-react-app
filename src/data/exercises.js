export const breathingExercises = [
  {
    id: 1,
    name: 'Box Breathing',
    description: 'Calm your mind with this Navy SEAL technique',
    duration: '4 min',
    pattern: { inhale: 4, hold1: 4, exhale: 4, hold2: 4 },
    cycles: 6,
    benefits: ['Reduces stress', 'Improves focus', 'Lowers blood pressure'],
    difficulty: 'Beginner',
    icon: 'square-outline'
  },
  {
    id: 2,
    name: '4-7-8 Breathing',
    description: 'The relaxing breath for better sleep',
    duration: '5 min',
    pattern: { inhale: 4, hold1: 7, exhale: 8, hold2: 0 },
    cycles: 4,
    benefits: ['Promotes sleep', 'Reduces anxiety', 'Calms nervous system'],
    difficulty: 'Beginner',
    icon: 'moon-outline'
  },
  {
    id: 3,
    name: 'Wim Hof Method',
    description: 'Power breathing for energy and resilience',
    duration: '10 min',
    pattern: { inhale: 2, hold1: 0, exhale: 2, hold2: 0, powerBreaths: 30, retention: 90 },
    cycles: 3,
    benefits: ['Boosts energy', 'Strengthens immune system', 'Increases focus'],
    difficulty: 'Advanced',
    icon: 'snow-outline'
  },
  {
    id: 4,
    name: 'Alternate Nostril',
    description: 'Balance your energy channels',
    duration: '6 min',
    pattern: { inhale: 4, hold1: 4, exhale: 4, hold2: 0, alternate: true },
    cycles: 10,
    benefits: ['Balances hemispheres', 'Reduces stress', 'Improves breathing'],
    difficulty: 'Intermediate',
    icon: 'sync-outline'
  },
  {
    id: 5,
    name: 'Energizing Breath',
    description: 'Quick wake-up breathing technique',
    duration: '3 min',
    pattern: { inhale: 1, hold1: 0, exhale: 1, hold2: 0 },
    cycles: 30,
    benefits: ['Increases alertness', 'Boosts energy', 'Clears mind'],
    difficulty: 'Beginner',
    icon: 'flash-outline'
  }
];

export const meditationSessions = [
  {
    id: 1,
    name: 'Morning Mindfulness',
    description: 'Start your day with clarity and intention',
    duration: '10 min',
    category: 'Mindfulness',
    icon: 'sunny-outline',
    color: '#f59e0b'
  },
  {
    id: 2,
    name: 'Body Scan Recovery',
    description: 'Release tension and promote muscle recovery',
    duration: '15 min',
    category: 'Recovery',
    icon: 'body-outline',
    color: '#10b981'
  },
  {
    id: 3,
    name: 'Pre-Workout Focus',
    description: 'Mental preparation for peak performance',
    duration: '5 min',
    category: 'Performance',
    icon: 'barbell-outline',
    color: '#6366f1'
  },
  {
    id: 4,
    name: 'Sleep Preparation',
    description: 'Calm your mind for restful sleep',
    duration: '20 min',
    category: 'Sleep',
    icon: 'moon-outline',
    color: '#8b5cf6'
  },
  {
    id: 5,
    name: 'Stress Relief',
    description: 'Release daily tension and anxiety',
    duration: '12 min',
    category: 'Relaxation',
    icon: 'leaf-outline',
    color: '#14b8a6'
  },
  {
    id: 6,
    name: 'Visualization',
    description: 'Visualize your goals and success',
    duration: '8 min',
    category: 'Performance',
    icon: 'eye-outline',
    color: '#ec4899'
  }
];

export const stretchingRoutines = [
  {
    id: 1,
    name: 'Full Body Flow',
    description: 'Complete stretching routine for all muscle groups',
    duration: '20 min',
    exercises: [
      { name: 'Neck Rolls', duration: 60, reps: '10 each direction', muscle: 'Neck' },
      { name: 'Shoulder Circles', duration: 60, reps: '10 each direction', muscle: 'Shoulders' },
      { name: 'Cat-Cow Stretch', duration: 90, reps: '10 cycles', muscle: 'Spine' },
      { name: 'Standing Forward Fold', duration: 60, reps: 'Hold', muscle: 'Hamstrings' },
      { name: 'Hip Flexor Stretch', duration: 60, reps: '30s each side', muscle: 'Hip Flexors' },
      { name: 'Pigeon Pose', duration: 90, reps: '45s each side', muscle: 'Glutes' },
      { name: 'Quad Stretch', duration: 60, reps: '30s each side', muscle: 'Quadriceps' },
      { name: 'Seated Spinal Twist', duration: 90, reps: '45s each side', muscle: 'Spine' },
      { name: 'Child\'s Pose', duration: 90, reps: 'Hold', muscle: 'Back' }
    ],
    difficulty: 'Beginner',
    icon: 'body-outline'
  },
  {
    id: 2,
    name: 'Post-Workout Recovery',
    description: 'Essential stretches after training',
    duration: '15 min',
    exercises: [
      { name: 'Standing Quad Stretch', duration: 60, reps: '30s each side', muscle: 'Quadriceps' },
      { name: 'Hamstring Stretch', duration: 60, reps: '30s each side', muscle: 'Hamstrings' },
      { name: 'Calf Stretch', duration: 60, reps: '30s each side', muscle: 'Calves' },
      { name: 'Hip Circles', duration: 60, reps: '10 each direction', muscle: 'Hips' },
      { name: 'Chest Opener', duration: 60, reps: 'Hold', muscle: 'Chest' },
      { name: 'Tricep Stretch', duration: 60, reps: '30s each side', muscle: 'Triceps' },
      { name: 'Figure Four Stretch', duration: 90, reps: '45s each side', muscle: 'Glutes' }
    ],
    difficulty: 'Beginner',
    icon: 'fitness-outline'
  },
  {
    id: 3,
    name: 'Morning Mobility',
    description: 'Wake up your body with dynamic stretches',
    duration: '10 min',
    exercises: [
      { name: 'Arm Circles', duration: 45, reps: '10 each direction', muscle: 'Shoulders' },
      { name: 'Leg Swings', duration: 60, reps: '10 each side', muscle: 'Hips' },
      { name: 'Torso Twists', duration: 45, reps: '10 each side', muscle: 'Spine' },
      { name: 'Walking Lunges', duration: 60, reps: '10 steps', muscle: 'Legs' },
      { name: 'Ankle Circles', duration: 45, reps: '10 each direction', muscle: 'Ankles' },
      { name: 'World\'s Greatest Stretch', duration: 90, reps: '5 each side', muscle: 'Full Body' }
    ],
    difficulty: 'Beginner',
    icon: 'sunny-outline'
  },
  {
    id: 4,
    name: 'Deep Flexibility',
    description: 'Intensive stretching for advanced flexibility',
    duration: '30 min',
    exercises: [
      { name: 'Splits Progression', duration: 120, reps: '60s each side', muscle: 'Hip Flexors' },
      { name: 'Pancake Stretch', duration: 120, reps: 'Hold', muscle: 'Hamstrings' },
      { name: 'Frog Stretch', duration: 120, reps: 'Hold', muscle: 'Groin' },
      { name: 'Cobra Stretch', duration: 90, reps: 'Hold', muscle: 'Core' },
      { name: 'Shoulder Dislocates', duration: 60, reps: '10 reps', muscle: 'Shoulders' },
      { name: 'Deep Lunge', duration: 120, reps: '60s each side', muscle: 'Hip Flexors' },
      { name: 'Seated Forward Fold', duration: 120, reps: 'Hold', muscle: 'Hamstrings' }
    ],
    difficulty: 'Advanced',
    icon: 'flame-outline'
  },
  {
    id: 5,
    name: 'Office Recovery',
    description: 'Quick stretches for desk workers',
    duration: '8 min',
    exercises: [
      { name: 'Neck Side Stretch', duration: 45, reps: '20s each side', muscle: 'Neck' },
      { name: 'Wrist Circles', duration: 30, reps: '10 each direction', muscle: 'Wrists' },
      { name: 'Seated Spinal Twist', duration: 60, reps: '30s each side', muscle: 'Spine' },
      { name: 'Standing Back Extension', duration: 45, reps: 'Hold', muscle: 'Lower Back' },
      { name: 'Hip Flexor Stretch', duration: 60, reps: '30s each side', muscle: 'Hip Flexors' },
      { name: 'Chest Door Stretch', duration: 45, reps: 'Hold', muscle: 'Chest' }
    ],
    difficulty: 'Beginner',
    icon: 'desktop-outline'
  }
];

export const recoveryTips = [
  {
    id: 1,
    title: 'Hydration',
    description: 'Drink at least 8 glasses of water daily for optimal recovery',
    icon: 'water-outline',
    color: '#3b82f6'
  },
  {
    id: 2,
    title: 'Sleep',
    description: 'Aim for 7-9 hours of quality sleep each night',
    icon: 'moon-outline',
    color: '#8b5cf6'
  },
  {
    id: 3,
    title: 'Nutrition',
    description: 'Consume protein within 30 minutes post-workout',
    icon: 'nutrition-outline',
    color: '#10b981'
  },
  {
    id: 4,
    title: 'Cold Therapy',
    description: 'Cold showers or ice baths reduce inflammation',
    icon: 'snow-outline',
    color: '#06b6d4'
  },
  {
    id: 5,
    title: 'Active Recovery',
    description: 'Light movement on rest days promotes blood flow',
    icon: 'walk-outline',
    color: '#f59e0b'
  },
  {
    id: 6,
    title: 'Foam Rolling',
    description: 'Self-myofascial release helps muscle recovery',
    icon: 'ellipse-outline',
    color: '#ef4444'
  }
];
