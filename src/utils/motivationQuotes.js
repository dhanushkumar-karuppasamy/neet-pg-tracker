export const MOTIVATION_QUOTES = [
  "I will win this exam!  🏆",
  "Every question I solve brings me closer to success!  💪",
  "I am capable, I am prepared, I am unstoppable! 🔥",
  "Today's effort is tomorrow's result! 🌟",
  "I am progressing every single day! 📈",
  "My dedication will pay off! 💎",
  "I trust my preparation and my ability! ✨",
  "Success is inevitable for me! 🎯",
  "I am focused, determined, and ready! 🚀",
  "This is my time to shine! ☀️",
  "I am mastering every concept step by step! 📚",
  "Hard work beats talent when talent doesn't work hard! 💯",
  "I believe in my dreams and my efforts! 🌈",
  "Champions are made in moments like these! 👑",
  "I am writing my success story today! ✍️",
  "My consistency is my superpower! ⚡",
  "I am getting better every day! 🌱",
  "Failure is not an option, only learning!  🧠",
  "I am exactly where I need to be! 🎓",
  "Victory tastes sweetest after hard work! 🍯"
];

// Function to get random motivation quote
export const getRandomMotivation = () => {
  const randomIndex = Math.floor(Math.random() * MOTIVATION_QUOTES.length);
  return MOTIVATION_QUOTES[randomIndex];
};