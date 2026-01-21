export const motivationalQuotes = [
  {
    id: 1,
    text: "The only bad workout is the one that didn't happen.",
    author: "Unknown"
  },
  {
    id: 2,
    text: "Recovery is not a sign of weakness, it's a sign of wisdom.",
    author: "Unknown"
  },
  {
    id: 3,
    text: "Your body can stand almost anything. It's your mind that you have to convince.",
    author: "Unknown"
  },
  {
    id: 4,
    text: "Rest when you're weary. Refresh and renew yourself, your body, your mind, your spirit.",
    author: "Ralph Marston"
  },
  {
    id: 5,
    text: "Take care of your body. It's the only place you have to live.",
    author: "Jim Rohn"
  },
  {
    id: 6,
    text: "The greatest wealth is health.",
    author: "Virgil"
  },
  {
    id: 7,
    text: "Strength does not come from physical capacity. It comes from an indomitable will.",
    author: "Mahatma Gandhi"
  },
  {
    id: 8,
    text: "Progress, not perfection.",
    author: "Unknown"
  },
  {
    id: 9,
    text: "The pain you feel today will be the strength you feel tomorrow.",
    author: "Unknown"
  },
  {
    id: 10,
    text: "Don't count the days, make the days count.",
    author: "Muhammad Ali"
  },
  {
    id: 11,
    text: "Success is the sum of small efforts, repeated day in and day out.",
    author: "Robert Collier"
  },
  {
    id: 12,
    text: "The body achieves what the mind believes.",
    author: "Unknown"
  },
  {
    id: 13,
    text: "Breathe. Recover. Rise stronger.",
    author: "Unknown"
  },
  {
    id: 14,
    text: "Champions keep playing until they get it right.",
    author: "Billie Jean King"
  },
  {
    id: 15,
    text: "Your health is an investment, not an expense.",
    author: "Unknown"
  },
  {
    id: 16,
    text: "Every accomplishment starts with the decision to try.",
    author: "John F. Kennedy"
  },
  {
    id: 17,
    text: "Train hard, recover harder.",
    author: "Unknown"
  },
  {
    id: 18,
    text: "The difference between the impossible and the possible lies in determination.",
    author: "Tommy Lasorda"
  },
  {
    id: 19,
    text: "Listen to your body. It knows what it needs.",
    author: "Unknown"
  },
  {
    id: 20,
    text: "Discipline is the bridge between goals and accomplishment.",
    author: "Jim Rohn"
  }
];

export const getRandomQuote = () => {
  const randomIndex = Math.floor(Math.random() * motivationalQuotes.length);
  return motivationalQuotes[randomIndex];
};

export const getDailyQuote = () => {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
  return motivationalQuotes[dayOfYear % motivationalQuotes.length];
};
