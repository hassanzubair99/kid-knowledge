export type Comprehension = {
  title: string;
  passage: string;
  questions: {
    question: string;
    answer: string;
  }[];
  type: 'comprehension';
};

export const comprehensions: Comprehension[] = [
  {
    title: 'The Journey to the Sea',
    passage: `Last year, our school organized a trip to the sea. It was the first time many of us had seen the ocean, so we were very excited. Early in the morning, we boarded the school bus. Everyone had packed snacks, water bottles, and some even brought cameras to capture the memories.\n\nThe journey took three hours, and we sang songs along the way. When we reached the beach, the air smelled fresh and salty. The sound of the waves crashing against the shore was relaxing. Some students ran straight to the water, while others collected seashells of different shapes and colors. Our teachers reminded us to be careful and not go too far into the sea.\n\nAfter a while, we played a game of volleyball on the sand. Even those who had never played before enjoyed it. At lunchtime, we sat together under a large umbrella and shared food. Some students built sandcastles, while others wrote their names in the wet sand.\n\nAs the sun began to set, the sky turned orange and pink. It was a beautiful sight that made us all silent for a moment. On the way back, everyone felt tired but happy. It was a day we would never forget.`,
    questions: [
      { question: 'Why was this trip special for many students?', answer: 'It was the first time many of them had seen the ocean.' },
      { question: 'How long did the journey to the beach take?', answer: 'Three hours.' },
      { question: 'What did some students bring with them for the trip?', answer: 'Snacks, water bottles, and cameras.' },
      { question: 'What were two activities the students did at the beach?', answer: 'They went in the water, collected seashells, played volleyball, built sandcastles, or wrote their names in the sand.' },
      { question: 'What safety advice did the teachers give?', answer: 'To be careful and not go too far into the sea.' },
      { question: 'How was the sunset described in the passage?', answer: 'Orange and pink.' },
      { question: 'How did the students feel on the way back?', answer: 'Tired but happy.' },
    ],
    type: 'comprehension',
  },
  {
    title: 'The Mysterious Garden',
    passage: `One summer morning, Fatima found a small key in her backyard. She didn’t know where it came from. Curious, she searched around and discovered a tiny wooden door hidden behind some bushes. When she used the key, the door creaked open to reveal a beautiful hidden garden.\n\nThe garden was full of colorful flowers, tall trees, and a small pond with fish swimming in it. Birds were singing, and butterflies danced in the air. Fatima felt like she had entered a magical place. She visited the garden every day, feeding the fish and picking flowers to take home.\n\nOne day, she met an old woman in the garden. The woman smiled and told Fatima that the garden belonged to her family for many years, but no one had cared for it. Fatima promised to take care of it and keep it a secret. From that day on, the garden became her favorite place in the world.`,
    questions: [
        { question: 'What did Fatima find in her backyard?', answer: 'A small key.' },
        { question: 'Where was the hidden wooden door?', answer: 'Behind some bushes.' },
        { question: 'Name two things Fatima saw in the garden.', answer: 'Colorful flowers, tall trees, a pond with fish, birds, or butterflies.' },
        { question: 'How did she feel when she entered the garden?', answer: 'Like she had entered a magical place.' },
        { question: 'Who did she meet in the garden one day?', answer: 'An old woman.' },
        { question: 'What promise did Fatima make?', answer: 'To take care of the garden and keep it a secret.' },
        { question: 'Why did the garden become her favorite place?', answer: 'Because it was a magical place she cared for.' }
    ],
    type: 'comprehension',
  },
  {
    title: 'The Lost Puppy',
    passage: `Ahmed was walking home from school when he heard a soft whimpering sound. He looked around and saw a small brown puppy sitting under a bench. The puppy looked scared and hungry. Ahmed gently picked it up and noticed it had a collar with no name.\n\nAhmed decided to take the puppy home. He gave it some milk and bread. The puppy wagged its tail happily. That evening, Ahmed and his father went around the neighborhood asking if anyone had lost a puppy. Finally, an old man came forward, smiling with relief. The puppy belonged to him, and it had run away earlier in the day.\n\nThe old man thanked Ahmed and gave him a chocolate bar as a reward. Ahmed felt happy knowing he had helped reunite the puppy with its owner.`,
    questions: [
        { question: 'Where did Ahmed find the puppy?', answer: 'Under a bench.' },
        { question: 'What did the puppy look like?', answer: 'Small and brown.' },
        { question: 'What did Ahmed give the puppy to eat?', answer: 'Milk and bread.' },
        { question: 'How did the puppy show it was happy?', answer: 'It wagged its tail.' },
        { question: 'How did Ahmed try to find the puppy’s owner?', answer: 'He and his father went around the neighborhood asking people.' },
        { question: 'Who did the puppy belong to?', answer: 'An old man.' },
        { question: 'What reward did Ahmed get?', answer: 'A chocolate bar.' }
    ],
    type: 'comprehension',
  },
  {
    title: 'The Science Fair',
    passage: `Every year, our school holds a science fair. This year, Sara decided to make a model of a volcano. She used clay for the shape, painted it brown, and added red and orange paper for lava. On the day of the fair, she mixed baking soda and vinegar inside the volcano, and it bubbled and overflowed like real lava.\n\nEveryone was amazed. The judges asked her how it worked, and she explained that mixing baking soda with vinegar causes a reaction that produces gas, which pushes the liquid out. Sara won first prize for her creativity and clear explanation.\n\nHer parents were very proud, and Sara decided she wanted to be a scientist when she grew up.`,
    questions: [
        { question: 'What did Sara make for the science fair?', answer: 'A model of a volcano.' },
        { question: 'What materials did she use for the volcano’s shape?', answer: 'Clay.' },
        { question: 'What colors did she use for lava?', answer: 'Red and orange paper.' },
        { question: 'What happened when she mixed baking soda and vinegar?', answer: 'It bubbled and overflowed like real lava.' },
        { question: 'What did Sara explain to the judges?', answer: 'That mixing baking soda with vinegar produces gas.' },
        { question: 'What prize did Sara win?', answer: 'First prize.' },
        { question: 'What does Sara want to be when she grows up?', answer: 'A scientist.' }
    ],
    type: 'comprehension',
  },
  {
    title: 'The Brave Little Bird',
    passage: `In a tall tree lived a little bird named Chirpy. Chirpy loved to sing but was afraid to fly far from the nest. One day, a strong wind blew, and Chirpy’s nest shook. A branch broke, and one of Chirpy’s friends was stuck on the ground, unable to fly back.\n\nChirpy was scared but knew he had to help. He spread his wings and flew down, even though it was his first time flying so far. Carefully, he helped his friend climb onto his back and flew up to the nest.\n\nFrom that day, Chirpy was no longer afraid of flying. He realized that sometimes, courage comes when we help others.`,
    questions: [
        { question: 'Where did Chirpy live?', answer: 'In a tall tree.' },
        { question: 'What was Chirpy afraid of?', answer: 'Flying far from the nest.' },
        { question: 'What happened when the wind blew?', answer: 'A branch broke and his friend got stuck on the ground.' },
        { question: 'Why was Chirpy’s friend stuck?', answer: 'It was unable to fly back up.' },
        { question: 'What did Chirpy do to help his friend?', answer: 'He flew down and carried his friend on his back to the nest.' },
        { question: 'What did Chirpy learn from the experience?', answer: 'That sometimes, courage comes when we help others.' },
        { question: 'Why is this story called "The Brave Little Bird"?', answer: 'Because Chirpy overcame his fear to help his friend.' }
    ],
    type: 'comprehension',
  }
];
