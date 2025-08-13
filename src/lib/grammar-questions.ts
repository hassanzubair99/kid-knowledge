export type GrammarQuestion = {
  tense: string;
  question: string;
  verb: string;
  answer: string;
  type: 'grammar';
  category: 'English Grammar';
};

export const grammarQuestions: GrammarQuestion[] = [
  // A. Present Simple (Q1–10)
  { tense: 'Present Simple', question: 'She ____ to play football.', verb: 'like', answer: 'likes', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Simple', question: 'They ____ to school every day.', verb: 'go', answer: 'go', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Simple', question: 'My father ____ in an office.', verb: 'work', answer: 'works', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Simple', question: 'We ____ junk food.', verb: 'not / eat', answer: 'do not eat', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Simple', question: 'The sun ____ in the east.', verb: 'rise', answer: 'rises', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Simple', question: 'Water ____ at 100°C.', verb: 'boil', answer: 'boils', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Simple', question: 'I ____ in Karachi.', verb: 'live', answer: 'live', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Simple', question: 'Cats ____ milk.', verb: 'like', answer: 'like', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Simple', question: 'My friends ____ me every Sunday.', verb: 'visit', answer: 'visit', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Simple', question: 'He ____ Spanish.', verb: 'not / speak', answer: 'does not speak', type: 'grammar', category: 'English Grammar' },

  // B. Present Continuous (Q11–20)
  { tense: 'Present Continuous', question: 'She ____ a book now.', verb: 'read', answer: 'is reading', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Continuous', question: 'They ____ cricket in the park.', verb: 'play', answer: 'are playing', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Continuous', question: 'I ____ for my exams.', verb: 'study', answer: 'am studying', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Continuous', question: 'The baby ____ at the moment.', verb: 'sleep', answer: 'is sleeping', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Continuous', question: 'We ____ TV.', verb: 'watch', answer: 'are watching', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Continuous', question: 'He ____ in the pool.', verb: 'not / swim', answer: 'is not swimming', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Continuous', question: 'It ____ outside.', verb: 'rain', answer: 'is raining', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Continuous', question: 'The children ____ pictures.', verb: 'paint', answer: 'are painting', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Continuous', question: 'I ____ a letter now.', verb: 'write', answer: 'am writing', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Continuous', question: 'She ____ on the stage.', verb: 'dance', answer: 'is dancing', type: 'grammar', category: 'English Grammar' },

  // C. Present Perfect (Q21–30)
  { tense: 'Present Perfect', question: 'I ____ breakfast already.', verb: 'eat', answer: 'have eaten', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Perfect', question: 'They ____ London twice.', verb: 'visit', answer: 'have visited', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Perfect', question: 'She ____ her homework.', verb: 'finish', answer: 'has finished', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Perfect', question: 'We ____ that movie.', verb: 'not / see', answer: 'have not seen', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Perfect', question: 'He ____ three books.', verb: 'write', answer: 'has written', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Perfect', question: 'My friends ____ here many times.', verb: 'come', answer: 'have come', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Perfect', question: 'I ____ to Canada.', verb: 'never / be', answer: 'have never been', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Perfect', question: 'The train ____.', verb: 'just / leave', answer: 'has just left', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Perfect', question: 'They ____ a new car.', verb: 'buy', answer: 'have bought', type: 'grammar', category: 'English Grammar' },
  { tense: 'Present Perfect', question: 'She ____ her phone.', verb: 'break', answer: 'has broken', type: 'grammar', category: 'English Grammar' },

  // D. Past Simple (Q31–40)
  { tense: 'Past Simple', question: 'She ____ a movie yesterday.', verb: 'watch', answer: 'watched', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Simple', question: 'They ____ to the zoo last week.', verb: 'go', answer: 'went', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Simple', question: 'I ____ pizza for dinner.', verb: 'eat', answer: 'ate', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Simple', question: 'We ____ football yesterday.', verb: 'not / play', answer: 'did not play', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Simple', question: 'He ____ to work.', verb: 'drive', answer: 'drove', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Simple', question: 'My brother ____ for the test.', verb: 'study', answer: 'studied', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Simple', question: 'The teacher ____ the lesson.', verb: 'explain', answer: 'explained', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Simple', question: 'They ____ their grandparents.', verb: 'visit', answer: 'visited', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Simple', question: 'I ____ a letter to my friend.', verb: 'write', answer: 'wrote', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Simple', question: 'She ____ a red dress.', verb: 'buy', answer: 'bought', type: 'grammar', category: 'English Grammar' },

  // E. Past Continuous (Q41–50)
  { tense: 'Past Continuous', question: 'I ____ TV when you called.', verb: 'watch', answer: 'was watching', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Continuous', question: 'They ____ cricket at 5 p.m.', verb: 'play', answer: 'were playing', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Continuous', question: 'She ____ while I was cooking.', verb: 'study', answer: 'was studying', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Continuous', question: 'We ____ in the park yesterday evening.', verb: 'walk', answer: 'were walking', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Continuous', question: 'The children ____ in the pool.', verb: 'swim', answer: 'were swimming', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Continuous', question: 'He ____ to me.', verb: 'not / listen', answer: 'was not listening', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Continuous', question: 'It ____ all night.', verb: 'rain', answer: 'was raining', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Continuous', question: 'My parents ____ to Lahore.', verb: 'travel', answer: 'were traveling', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Continuous', question: 'I ____ at midnight.', verb: 'sleep', answer: 'was sleeping', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Continuous', question: 'She ____ a novel when the lights went out.', verb: 'read', answer: 'was reading', type: 'grammar', category: 'English Grammar' },

  // F. Past Perfect (Q51–60)
  { tense: 'Past Perfect', question: 'I ____ my homework before dinner.', verb: 'finish', answer: 'had finished', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Perfect', question: 'They ____ when I arrived.', verb: 'leave', answer: 'had left', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Perfect', question: 'She ____ English for two years before moving.', verb: 'study', answer: 'had studied', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Perfect', question: 'We ____ before he came.', verb: 'already / eat', answer: 'had already eaten', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Perfect', question: 'He ____ the letter before I saw him.', verb: 'write', answer: 'had written', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Perfect', question: 'My friends ____ the museum before it closed.', verb: 'visit', answer: 'had visited', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Perfect', question: 'I ____ such a movie before.', verb: 'never / see', answer: 'had never seen', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Perfect', question: 'They ____ the project by Monday.', verb: 'finish', answer: 'had finished', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Perfect', question: 'She ____ dinner before guests arrived.', verb: 'cook', answer: 'had cooked', type: 'grammar', category: 'English Grammar' },
  { tense: 'Past Perfect', question: 'The rain ____ before the match began.', verb: 'stop', answer: 'had stopped', type: 'grammar', category: 'English Grammar' },

  // G. Future Simple (Q61–70)
  { tense: 'Future Simple', question: 'I ____ to the market tomorrow.', verb: 'go', answer: 'will go', type: 'grammar', category: 'English Grammar' },
  { tense: 'Future Simple', question: 'They ____ to Islamabad next week.', verb: 'travel', answer: 'will travel', type: 'grammar', category: 'English Grammar' },
  { tense: 'Future Simple', question: 'She ____ you with your homework.', verb: 'help', answer: 'will help', type: 'grammar', category: 'English Grammar' },
  { tense: 'Future Simple', question: 'We ____ TV tonight.', verb: 'not / watch', answer: 'will not watch', type: 'grammar', category: 'English Grammar' },
  { tense: 'Future Simple', question: 'He ____ you later.', verb: 'call', answer: 'will call', type: 'grammar', category: 'English Grammar' },
  { tense: 'Future Simple', question: 'My friends ____ me on Sunday.', verb: 'visit', answer: 'will visit', type: 'grammar', category: 'English Grammar' },
  { tense: 'Future Simple', question: 'It ____ tomorrow.', verb: 'rain', answer: 'will rain', type: 'grammar', category: 'English Grammar' },
  { tense: 'Future Simple', question: 'I ____ my work by 5 p.m.', verb: 'finish', answer: 'will finish', type: 'grammar', category: 'English Grammar' },
  { tense: 'Future Simple', question: 'They ____ cricket in the afternoon.', verb: 'play', answer: 'will play', type: 'grammar', category: 'English Grammar' },
  { tense: 'Future Simple', question: 'She ____ a new dress.', verb: 'buy', answer: 'will buy', type: 'grammar', category: 'English Grammar' },

  // H. Future Continuous (Q71–80)
  { tense: 'Future Continuous', question: 'I ____ at 8 p.m. tonight.', verb: 'study', answer: 'will be studying', type: 'grammar', category: 'English Grammar' },
  { tense: 'Future Continuous', question: 'They ____ to Lahore next month.', verb: 'travel', answer: 'will be traveling', type: 'grammar', category: 'English Grammar' },
  { tense: 'Future Continuous', question: 'She ____ dinner when you arrive.', verb: 'cook', answer: 'will be cooking', type: 'grammar', category: 'English Grammar' },
  { tense: 'Future Continuous', question: 'We ____ TV later.', verb: 'watch', answer: 'will be watching', type: 'grammar', category: 'English Grammar' },
  { tense: 'Future Continuous', question: 'He ____ tomorrow afternoon.', verb: 'not / work', answer: 'will not be working', type: 'grammar', category: 'English Grammar' },
  { tense: 'Future Continuous', question: 'The children ____ in the garden.', verb: 'play', answer: 'will be playing', type: 'grammar', category: 'English Grammar' },
  { tense: 'Future Continuous', question: 'I ____ at that time.', verb: 'sleep', answer: 'will be sleeping', type: 'grammar', category: 'English Grammar' },
  { tense: 'Future Continuous', question: 'They ____ to the beach.', verb: 'drive', answer: 'will be driving', type: 'grammar', category: 'English Grammar' },
  { tense: 'Future Continuous', question: 'She ____ at the concert.', verb: 'sing', answer: 'will be singing', type: 'grammar', category: 'English Grammar' },
  { tense: 'Future Continuous', question: 'We ____ your birthday tomorrow.', verb: 'celebrate', answer: 'will be celebrating', type: 'grammar', category: 'English Grammar' },

  // I. Mixed Tenses (Q81–100)
  { tense: 'Mixed Tenses', question: 'She ____ very tired yesterday.', verb: 'be', answer: 'was', type: 'grammar', category: 'English Grammar' },
  { tense: 'Mixed Tenses', question: 'They ____ lunch when I arrived.', verb: 'have', answer: 'were having', type: 'grammar', category: 'English Grammar' },
  { tense: 'Mixed Tenses', question: 'I ____ Murree last year.', verb: 'visit', answer: 'visited', type: 'grammar', category: 'English Grammar' },
  { tense: 'Mixed Tenses', question: 'We ____ for you since morning.', verb: 'wait', answer: 'have been waiting', type: 'grammar', category: 'English Grammar' },
  { tense: 'Mixed Tenses', question: 'He ____ the book yet.', verb: 'not / finish', answer: 'has not finished', type: 'grammar', category: 'English Grammar' },
  { tense: 'Mixed Tenses', question: 'They ____ English for 3 years.', verb: 'study', answer: 'have been studying', type: 'grammar', category: 'English Grammar' },
  { tense: 'Mixed Tenses', question: 'The train ____ before I got there.', verb: 'leave', answer: 'had left', type: 'grammar', category: 'English Grammar' },
  { tense: 'Mixed Tenses', question: 'I ____ him yesterday.', verb: 'see', answer: 'saw', type: 'grammar', category: 'English Grammar' },
  { tense: 'Mixed Tenses', question: 'We ____ cricket when it started raining.', verb: 'play', answer: 'were playing', type: 'grammar', category: 'English Grammar' },
  { tense: 'Mixed Tenses', question: 'She ____ you tomorrow.', verb: 'call', answer: 'will call', type: 'grammar', category: 'English Grammar' },
  { tense: 'Mixed Tenses', question: 'They ____ anything since morning.', verb: 'not / eat', answer: 'have not eaten', type: 'grammar', category: 'English Grammar' },
  { tense: 'Mixed Tenses', question: 'He ____ me when I was in trouble.', verb: 'help', answer: 'helped', type: 'grammar', category: 'English Grammar' },
  { tense: 'Mixed Tenses', question: 'I ____ for 8 hours last night.', verb: 'sleep', answer: 'slept', type: 'grammar', category: 'English Grammar' },
  { tense: 'Mixed Tenses', question: 'The children ____ cartoons now.', verb: 'watch', answer: 'are watching', type: 'grammar', category: 'English Grammar' },
  { tense: 'Mixed Tenses', question: 'We ____ before, haven’t we?', verb: 'meet', answer: 'have met', type: 'grammar', category: 'English Grammar' },
  { tense: 'Mixed Tenses', question: 'He ____ for the exam next week.', verb: 'study', answer: 'will study', type: 'grammar', category: 'English Grammar' },
  { tense: 'Mixed Tenses', question: 'I ____ this song before.', verb: 'never / hear', answer: 'have never heard', type: 'grammar', category: 'English Grammar' },
  { tense: 'Mixed Tenses', question: 'They ____ for school already.', verb: 'leave', answer: 'have left', type: 'grammar', category: 'English Grammar' },
  { tense: 'Mixed Tenses', question: 'We ____ here since 2015.', verb: 'work', answer: 'have been working', type: 'grammar', category: 'English Grammar' },
  { tense: 'Mixed Tenses', question: 'She ____ to London next month.', verb: 'go', answer: 'is going', type: 'grammar', category: 'English Grammar' },
];
