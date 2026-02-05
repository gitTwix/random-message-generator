// Generate random messages

// Data arrays
const advice = ["Start small", "Take risks", "Love yourself"];
const actions = ["Smile more", "Take a walk", "Call a friend"];
const luck = ["Luck is on your side", "Prepare for challenges", "Great things await you"];

// Function to get a random element from an array
const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Generate a random message
const generateMessage = () => {
  const randomAdvice = getRandom(advice);
  const randomAction = getRandom(actions);
  const randomLuck = getRandom(luck);
  
  return `${randomAdvice}. ${randomAction}. ${randomLuck}.`;
};

// Output the message
console.log(generateMessage());