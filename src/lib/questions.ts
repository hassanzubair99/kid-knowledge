export type Question = {
  category: string;
  question: string;
  answer: string;
  type: 'knowledge';
};

export const questions: Question[] = [
  // General Knowledge
  {
    category: 'General Knowledge',
    question: 'What is the capital city of Pakistan?',
    answer: 'Islamabad',
    type: 'knowledge',
  },
  {
    category: 'General Knowledge',
    question: 'How many days are in a week?',
    answer: '7',
    type: 'knowledge',
  },
  {
    category: 'General Knowledge',
    question: 'What is the color of the sky on a clear day?',
    answer: 'Blue',
    type: 'knowledge',
  },
  {
    category: 'General Knowledge',
    question: 'How many continents are there in the world?',
    answer: '7',
    type: 'knowledge',
  },
  {
    category: 'General Knowledge',
    question: 'Which planet is called the "Red Planet"?',
    answer: 'Mars',
    type: 'knowledge',
  },
  {
    category: 'General Knowledge',
    question: 'Who is the founder of Pakistan?',
    answer: 'Muhammad Ali Jinnah',
    type: 'knowledge',
  },
  {
    category: 'General Knowledge',
    question: 'How many letters are in the English alphabet?',
    answer: '26',
    type: 'knowledge',
  },
  {
    category: 'General Knowledge',
    question: 'Which animal is known as the "King of the Jungle"?',
    answer: 'Lion',
    type: 'knowledge',
  },
  {
    category: 'General Knowledge',
    question: 'How many months are in a year?',
    answer: '12',
    type: 'knowledge',
  },
  {
    category: 'General Knowledge',
    question: 'What is the national flower of Pakistan?',
    answer: 'Jasmine',
    type: 'knowledge',
  },
  // Mathematics
  { category: 'Mathematics', question: 'What is 5 + 3?', answer: '8', type: 'knowledge' },
  { category: 'Mathematics', question: 'What is 10 − 4?', answer: '6', type: 'knowledge' },
  { category: 'Mathematics', question: 'What is 6 × 2?', answer: '12', type: 'knowledge' },
  { category: 'Mathematics', question: 'What is 20 ÷ 5?', answer: '4', type: 'knowledge' },
  {
    category: 'Mathematics',
    question: 'If you have 12 apples and you eat 3, how many are left?',
    answer: '9',
    type: 'knowledge',
  },
  {
    category: 'Mathematics',
    question: 'What is the next number after 49?',
    answer: '50',
    type: 'knowledge',
  },
  {
    category: 'Mathematics',
    question: 'What is half of 100?',
    answer: '50',
    type: 'knowledge',
  },
  { category: 'Mathematics', question: 'What is 15 + 25?', answer: '40', type: 'knowledge' },
  {
    category: 'Mathematics',
    question: 'If a rectangle has a length of 6 and width of 4, what is its perimeter?',
    answer: '20',
    type: 'knowledge',
  },
  { category: 'Mathematics', question: 'What is the value of 7 × 7?', answer: '49', type: 'knowledge' },
  // English
  {
    category: 'English',
    question: 'Fill in the blank: The cat is _____ the box. (in/on)',
    answer: 'in',
    type: 'knowledge',
  },
  {
    category: 'English',
    question: 'What is the opposite of "hot"?',
    answer: 'cold',
    type: 'knowledge',
  },
  {
    category: 'English',
    question: 'Change this to plural: "child".',
    answer: 'children',
    type: 'knowledge',
  },
  {
    category: 'English',
    question: 'Which word is a noun: jump, tree, run?',
    answer: 'tree',
    type: 'knowledge',
  },
  {
    category: 'English',
    question: 'Make a sentence with the word "happy".',
    answer: 'I am happy',
    type: 'knowledge',
  },
  {
    category: 'English',
    question: 'What is the past tense of "eat"?',
    answer: 'ate',
    type: 'knowledge',
  },
  {
    category: 'English',
    question: 'Which word rhymes with "ball"? (tall/car)',
    answer: 'tall',
    type: 'knowledge',
  },
  {
    category: 'English',
    question: 'Write the missing letter: S_N (Hint: a star that gives light)',
    answer: 'U',
    type: 'knowledge',
  },
  {
    category: 'English',
    question: 'What is the opposite of "fast"?',
    answer: 'slow',
    type: 'knowledge',
  },
  {
    category: 'English',
    question: 'Which letter comes after Q in the alphabet?',
    answer: 'R',
    type: 'knowledge',
  },
  // Science
  {
    category: 'Science',
    question: 'Which part of the plant makes food?',
    answer: 'Leaves',
    type: 'knowledge',
  },
  {
    category: 'Science',
    question: 'How many legs does an insect have?',
    answer: '6',
    type: 'knowledge',
  },
  {
    category: 'Science',
    question: 'What do humans breathe in?',
    answer: 'Oxygen',
    type: 'knowledge',
  },
  {
    category: 'Science',
    question: 'Which gas do plants release during photosynthesis?',
    answer: 'Oxygen',
    type: 'knowledge',
  },
  {
    category: 'Science',
    question: 'What is the largest planet in our solar system?',
    answer: 'Jupiter',
    type: 'knowledge',
  },
  {
    category: 'Science',
    question: 'Which organ pumps blood in the human body?',
    answer: 'Heart',
    type: 'knowledge',
  },
  {
    category: 'Science',
    question: 'What is the process of water changing into vapor called?',
    answer: 'Evaporation',
    type: 'knowledge',
  },
  {
    category: 'Science',
    question: 'What is the fastest land animal?',
    answer: 'Cheetah',
    type: 'knowledge',
  },
  {
    category: 'Science',
    question: 'How many bones are in an adult human body?',
    answer: '206',
    type: 'knowledge',
  },
  {
    category: 'Science',
    question: 'What is the smallest unit of life?',
    answer: 'Cell',
    type: 'knowledge',
  },
  // Islamic Studies
  {
    category: 'Islamic Studies',
    question: 'Who was the last prophet in Islam?',
    answer: 'Muhammad',
    type: 'knowledge',
  },
  {
    category: 'Islamic Studies',
    question: 'How many pillars of Islam are there?',
    answer: '5',
    type: 'knowledge',
  },
  {
    category: 'Islamic Studies',
    question: 'What is the first pillar of Islam?',
    answer: 'Shahada',
    type: 'knowledge',
  },
  {
    category: 'Islamic Studies',
    question: 'What is the holy book of Muslims?',
    answer: 'Quran',
    type: 'knowledge',
  },
  {
    category: 'Islamic Studies',
    question: 'In which month do Muslims fast?',
    answer: 'Ramadan',
    type: 'knowledge',
  },
  {
    category: 'Islamic Studies',
    question: 'How many times a day do Muslims pray?',
    answer: '5',
    type: 'knowledge',
  },
  {
    category: 'Islamic Studies',
    question: 'What is the name of the first Islamic month?',
    answer: 'Muharram',
    type: 'knowledge',
  },
  {
    category: 'Islamic Studies',
    question: 'Who was the first caliph of Islam?',
    answer: 'Abu Bakr',
    type: 'knowledge',
  },
  {
    category: 'Islamic Studies',
    question: 'In which city is the Kaaba located?',
    answer: 'Makkah',
    type: 'knowledge',
  },
  {
    category: 'Islamic Studies',
    question: 'What is the name of Prophet Muhammad’s (ﷺ) father?',
    answer: 'Abdullah',
    type: 'knowledge',
  },
];
