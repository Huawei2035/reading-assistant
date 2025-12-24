// Lesson data for "Shaping Young Lives with Sports"

export interface Vocabulary {
  word: string;
  level: 'advanced' | 'phrase' | 'collocation'; // red, yellow, green
  definition: string;
  chineseDefinition: string;
  partOfSpeech: string;
  etymology?: string;
  exampleSentence: string;
  exampleTranslation: string;
}

export interface Paragraph {
  id: number;
  title: string;
  englishText: string;
  chineseText: string;
  preReadingQuestion?: string;
  keyPoints?: string[];
  sentencePatterns?: SentencePattern[];
  discussionQuestion?: string;
}

export interface SentencePattern {
  pattern: string;
  usage: string;
  examples: string[];
}

export interface ComprehensionQuestion {
  id: number;
  paragraphId: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface VocabularyExercise {
  id: number;
  type: 'fill-blank' | 'matching' | 'sentence-reorder';
  question: string;
  options?: string[];
  correctAnswer: string | string[];
  explanation: string;
}

// Vocabulary data
export const vocabularyList: Vocabulary[] = [
  {
    word: 'molded',
    level: 'advanced',
    definition: 'shaped or formed',
    chineseDefinition: '塑造，培养',
    partOfSpeech: 'v. (past tense)',
    etymology: 'mold (n./v.)',
    exampleSentence: 'Character is molded by experience.',
    exampleTranslation: '性格由经历塑造而成。'
  },
  {
    word: 'attributes',
    level: 'advanced',
    definition: 'qualities or characteristics',
    chineseDefinition: '特质，特性',
    partOfSpeech: 'n. (plural)',
    exampleSentence: 'Physical attributes are important in sports.',
    exampleTranslation: '身体特质在体育运动中很重要。'
  },
  {
    word: 'abstract',
    level: 'advanced',
    definition: 'existing in thought or as an idea but not having a physical or concrete existence',
    chineseDefinition: '抽象的',
    partOfSpeech: 'adj.',
    exampleSentence: 'Many lessons remain abstract concepts until made real.',
    exampleTranslation: '许多经验教训在变为现实之前仍是抽象的概念。'
  },
  {
    word: 'inherently',
    level: 'advanced',
    definition: 'naturally, as a basic or permanent quality',
    chineseDefinition: '天生地，固有地',
    partOfSpeech: 'adv.',
    exampleSentence: 'Some people are inherently talented at music.',
    exampleTranslation: '有些人天生具有音乐天赋。'
  },
  {
    word: 'envious',
    level: 'advanced',
    definition: 'feeling or showing envy',
    chineseDefinition: '嫉妒的，羡慕的',
    partOfSpeech: 'adj.',
    exampleSentence: 'Those lacking in talent should never be envious.',
    exampleTranslation: '天分不足的人绝不该嫉妒他人。'
  },
  {
    word: 'humble in victory',
    level: 'phrase',
    definition: 'not boastful or arrogant after winning',
    chineseDefinition: '胜不骄',
    partOfSpeech: 'phrase',
    exampleSentence: 'Being humble in victory shows good character.',
    exampleTranslation: '胜不骄体现了良好的品格。'
  },
  {
    word: 'natural ability',
    level: 'phrase',
    definition: 'talent one is born with',
    chineseDefinition: '天赋',
    partOfSpeech: 'phrase',
    exampleSentence: 'Natural ability can be enhanced through practice.',
    exampleTranslation: '天赋可以通过练习得到提升。'
  },
  {
    word: 'free rides',
    level: 'phrase',
    definition: 'something obtained without effort',
    chineseDefinition: '免费的午餐',
    partOfSpeech: 'phrase',
    exampleSentence: 'There are no free rides in life.',
    exampleTranslation: '生活中没有免费的午餐。'
  },
  {
    word: 'common goal',
    level: 'collocation',
    definition: 'a shared objective',
    chineseDefinition: '共同目标',
    partOfSpeech: 'noun phrase',
    exampleSentence: 'The team worked toward a common goal.',
    exampleTranslation: '团队朝着共同的目标努力。'
  },
  {
    word: 'team spirit',
    level: 'collocation',
    definition: 'willingness to work as part of a team',
    chineseDefinition: '团队精神',
    partOfSpeech: 'noun phrase',
    exampleSentence: 'Team spirit is essential for success.',
    exampleTranslation: '团队精神对成功至关重要。'
  },
  {
    word: 'hard work',
    level: 'collocation',
    definition: 'a great deal of effort or endurance',
    chineseDefinition: '努力工作',
    partOfSpeech: 'noun phrase',
    exampleSentence: 'Hard work pays off in the end.',
    exampleTranslation: '努力工作最终会有回报。'
  },
  {
    word: 'stimulation',
    level: 'advanced',
    definition: 'encouragement of something to make it develop or become more active',
    chineseDefinition: '刺激，激励',
    partOfSpeech: 'n.',
    exampleSentence: 'Growing children need physical stimulation.',
    exampleTranslation: '成长中的孩子需要身体刺激。'
  },
  {
    word: 'inspiration',
    level: 'advanced',
    definition: 'the process of being mentally stimulated',
    chineseDefinition: '灵感，激励',
    partOfSpeech: 'n.',
    exampleSentence: 'Great teachers provide inspiration to students.',
    exampleTranslation: '伟大的老师为学生提供激励。'
  },
  {
    word: 'cooperation',
    level: 'advanced',
    definition: 'the action or process of working together',
    chineseDefinition: '合作，配合',
    partOfSpeech: 'n.',
    exampleSentence: 'Cooperation is crucial for team success.',
    exampleTranslation: '合作对团队成功至关重要。'
  },
  {
    word: 'emphasis',
    level: 'advanced',
    definition: 'special importance or prominence given to something',
    chineseDefinition: '强调',
    partOfSpeech: 'n.',
    exampleSentence: 'The emphasis should be on learning, not winning.',
    exampleTranslation: '重点应该在学习上，而不是赢得比赛。'
  }
];

// Paragraph data
export const paragraphs: Paragraph[] = [
  {
    id: 1,
    title: 'Introduction: Healthy Mind and Body',
    englishText: 'The leaders of tomorrow are shaped and molded in the here and now. The goal should be, in the words of the Roman poet Juvenal, "A healthy mind in a healthy body". For parents, teachers, and coaches, there is no greater responsibility than sustaining the mental and physical health of our young people.',
    chineseText: '未来领导者的塑造与培养在于当下。用罗马诗人尤维纳利斯的话来说，目标是"既有强健的体魄又有健全的心智"。对家长、老师和教练而言，最大的责任莫过于让我们的年轻人保持身心健康。',
    preReadingQuestion: 'What qualities do you think young leaders need?',
    keyPoints: [
      'Future leaders are shaped in the present',
      'The goal is both mental and physical health',
      'Adults have responsibility for young people\'s wellbeing'
    ],
    discussionQuestion: 'Do you agree that sports shape young lives? Why?'
  },
  {
    id: 2,
    title: 'Benefits of Team Sports',
    englishText: 'Growing children need inspiration and physical stimulation. Team sports are a great way to provide these attributes! More than just entertainment, through sports young people learn critical skills that will serve them well in their adult lives. The ability to work toward a common goal underlines the value of teamwork. Being both humble in victory and generous in defeat emphasizes the mutual obligation of graceful manners in all human interactions. The lessons our youth learn will stay with them all their lives, and there is no better place to assist this learning than the playing field.',
    chineseText: '成长中的孩子需要精神激励和身体刺激。团队体育运动是提供这些特质的极佳途径！运动不仅是娱乐，年轻人还可以通过运动学到令他们在日后的成年生活中受益的重要技能。为一个共同的目标而努力，这种能力凸显了团队协作的价值。胜不骄、败不馁强调在所有人际交往中保持优雅风度是彼此的义务。我们的年轻人从中学到的经验将伴随他们一生，而运动场正是帮助年轻人学习这些经验的最佳场所。',
    preReadingQuestion: 'What skills can sports teach young people?',
    sentencePatterns: [
      {
        pattern: 'There is no greater... than...',
        usage: 'Used to express the highest degree or importance',
        examples: [
          'There is no greater joy than helping others.',
          'There is no greater challenge than overcoming yourself.'
        ]
      }
    ],
    discussionQuestion: 'How important is teamwork in your life?'
  },
  {
    id: 3,
    title: 'Learning Through Experience',
    englishText: 'Of course, the most critical lessons youngsters receive are those that they are taught by their parents and teachers. Nevertheless, many lessons remain abstract concepts until they are made real by life experiences. You can talk about how bitter lemons are or how sweet honey is. However, you cannot understand the true meaning of "bitter" and "sweet" until you actually taste lemons and honey. Knowledge comes from the application of ideas in the experience of real life. Strategy, teamwork, and cooperation are crucial concepts that can be best learned and understood through sports. Team sports give children a natural place to work hard and learn valuable life lessons.',
    chineseText: '当然，年轻人所获得的最重要的经验是父母和老师教给他们的。然而，只有在生活中亲身经历之后，许多经验教训才不再是抽象的概念，而成为真实感受。你可以说柠檬有多苦或者蜂蜜有多甜。但是，只有在你真正品尝过柠檬和蜂蜜之后，你才能理解"苦"与"甜"的真正含义。想法只有应用到现实生活中才能变成知识。运动是学习和理解统筹规划、团队协作以及相互配合这些至关重要的概念的最佳途径。团队体育运动给孩子们提供了一个天然场所，让他们去努力拼搏并学习宝贵的人生经验。',
    preReadingQuestion: 'What\'s the difference between knowing something and experiencing it?',
    discussionQuestion: 'Can you think of a lesson you learned through experience?'
  },
  {
    id: 4,
    title: 'Beyond Natural Talent',
    englishText: 'Naturally, those who are inherently talented will be likely to spend more time on the field and achieve fame. They have the opportunity to develop leadership skills and earn the respect of their team members. However, the benefits of participating in team sports are not dependent on natural ability. Young people don\'t need to be stars to benefit from team membership. It doesn\'t matter whether they are gifted at their chosen sport. As a famous sportswriter said, "It\'s not whether you win or lose. It\'s how you play the game."',
    chineseText: '当然，那些有运动天赋的人可能会在运动场上花更多的时间，并更有可能出名。他们有机会培养自己的领导才能并赢得队友们的尊敬。然而，能否从参与团队体育运动中受益并不取决于天赋。年轻人不是非得成为体育明星才能从团队精神中受益。他们在自己选择的运动上有没有天赋并不重要。正如一位著名体育记者所说："输赢不重要，重要的是你在比赛中如何表现。"',
    preReadingQuestion: 'Do you need to be talented to benefit from sports?',
    sentencePatterns: [
      {
        pattern: 'It doesn\'t matter whether...',
        usage: 'Used to express that something is not important',
        examples: [
          'It doesn\'t matter whether you are rich or poor.',
          'It doesn\'t matter whether we win or lose.'
        ]
      }
    ],
    discussionQuestion: 'Is winning the most important thing in sports?'
  },
  {
    id: 5,
    title: 'Learning from Hard Work',
    englishText: 'Sports can inspire and encourage the less naturally talented athletes to do their best. What is missing in natural talent can be overcome through hard work, practice, and learning from the example of others. Those lacking in talent should never be envious, and they may learn more about the real world than the gifted players because they learn early on that there are no free rides and that they will have to make continuous effort if they want to achieve something. Through sports, they will learn the value of individual hard work and the even greater value of cooperation and teamwork. They will also learn the fundamental importance of planning and preparation for the positive outcome of their life\'s ambitions. These are all lessons that will be valuable to them both in their careers and in their personal lives.',
    chineseText: '运动能激励和鼓舞那些天分并不太高的选手去尽最大努力。一个人天分不足可以通过努力奋斗、训练和向其他榜样学习来弥补。天分不足的人绝不该嫉妒他人。他们可能比那些有天赋的运动员更了解这个真实的世界，因为他们很早就知道世上没有免费的午餐。要想取得成就，就必须不断地付出努力。通过运动，他们会认识到个人努力奋斗的价值，以及相互配合和团队协作的更大价值。他们还将认识到，如果想要自己的人生理想有积极的结果，做好计划与准备是极其重要的。这些经验对于他们的事业和个人生活来说都将是宝贵的。',
    preReadingQuestion: 'Can hard work overcome lack of talent?',
    discussionQuestion: 'Share an example when effort was more important than talent in your life.'
  },
  {
    id: 6,
    title: 'Warning: Potential Harm',
    englishText: 'Of course, participation in competitive team sports is not without hazards. Some psychologists have expressed considerable concern about the intensity of competition in youth sports. They argue that children often suffer psychological harm when the emphasis is exclusively on winning. An American football coach, famous for his competitive spirit, said, "Winning isn\'t everything; it is the only thing." Such an outlook can be harsh on children when they feel pressured to win. Child psychologists often blame parents and coaches for creating this pressure by being too demanding. Because of such excessive emphasis on winning, children miss the learning opportunities sports can offer. In such circumstances, the sports experience uncovers draining and harmful consequences, canceling out the many desirable effects of sports.',
    chineseText: '当然，参加团队竞技体育运动也并非没有危害。有些心理学家对年轻人体育竞技的激烈程度表示相当的担忧。他们认为，当一味强调要赢得比赛时，孩子们的心理常常受到伤害。一位以竞争意识强而闻名的美国橄榄球教练曾说："赢不是一切；赢是一切的一切。"这样的观点对于孩子们会过于苛刻，因为他们被迫去赢得比赛。儿童心理学家常常把这种压力归咎于父母和教练对孩子们要求过高。由于过于强调获胜，孩子们就错失了体育运动所能提供的学习机会。在这样的情况下，体育运动就会暴露出令人身心疲惫的伤害性后果，从而抵消其所能带来的诸多益处。',
    preReadingQuestion: 'What are some negative aspects of competitive sports?',
    discussionQuestion: 'How can we balance competition and learning in sports?'
  },
  {
    id: 7,
    title: 'Conclusion: Beyond the Surface',
    englishText: 'Sports teach much more than what is easily seen on the surface. Young athletes learn something every time they step onto the field. Playing sports does much more than just keep young bodies in shape and growing at healthy rates. It gives youth a sense of self-worth and accomplishment and teaches them to deal capably with failure and success. It helps them learn the ways of the world, the benefits of hard work and determination, and how to coexist with others to achieve a common goal. It allows youth to find a role they can fill, then to change or adapt to that role, and, over time, to grow and redefine who they are and who they will become. These are all traits that can be extremely useful in the real world, and developing such traits at an early age paves the way for success later in life.',
    chineseText: '体育运动教给我们的远比表面上显而易见的那些多得多。年轻的运动员每次踏上运动场都能学到一些东西。参加体育运动远远不只是让年轻人保持健康的体魄并健康成长。它给年轻人带来自我价值感和成就感，并教他们更好地面对成功与失败。它帮助年轻人了解处世之道，使他们认识到努力奋斗和坚定决心的益处，并学会如何与他人相处以实现共同的目标。它使年轻人找到自己的角色定位，为之做出相应的改变或调整，并随着时间的流逝逐渐成长，重新界定自己是什么样的人以及将来要成为什么样的人。这些都是在现实世界中极其有用的品质。早期培养这样的品质会为未来生活的成功铺平道路。',
    preReadingQuestion: 'What life skills can sports teach us?',
    discussionQuestion: 'How has sports or physical activity shaped who you are?'
  }
];

// Comprehension questions
export const comprehensionQuestions: ComprehensionQuestion[] = [
  {
    id: 1,
    paragraphId: 1,
    question: 'According to the author, what is the most critical responsibility for parents and teachers?',
    options: [
      'A. Making children competitive',
      'B. Sustaining mental and physical health',
      'C. Helping children win games',
      'D. Teaching academic subjects'
    ],
    correctAnswer: 1,
    explanation: 'The passage states "there is no greater responsibility than sustaining the mental and physical health of our young people."'
  },
  {
    id: 2,
    paragraphId: 2,
    question: 'What does "humble in victory" mean?',
    options: [
      'A. Feeling sad after winning',
      'B. Not boastful after winning',
      'C. Winning by accident',
      'D. Sharing the prize'
    ],
    correctAnswer: 1,
    explanation: '"Humble in victory" means not being arrogant or boastful when you win, showing graceful manners.'
  },
  {
    id: 3,
    paragraphId: 3,
    question: 'Why does the author use the example of lemons and honey?',
    options: [
      'A. To teach about nutrition',
      'B. To show that experience is necessary for true understanding',
      'C. To explain taste preferences',
      'D. To recommend healthy eating'
    ],
    correctAnswer: 1,
    explanation: 'The author uses this example to illustrate that abstract concepts become real only through actual experience.'
  },
  {
    id: 4,
    paragraphId: 4,
    question: 'According to the passage, who can benefit from team sports?',
    options: [
      'A. Only talented athletes',
      'B. Only those who want to be famous',
      'C. Everyone, regardless of talent',
      'D. Only natural leaders'
    ],
    correctAnswer: 2,
    explanation: 'The passage states "Young people don\'t need to be stars to benefit from team membership" and "It doesn\'t matter whether they are gifted."'
  },
  {
    id: 5,
    paragraphId: 5,
    question: 'What might less talented athletes learn that gifted ones might not?',
    options: [
      'A. How to give up easily',
      'B. That there are no free rides in life',
      'C. How to be envious of others',
      'D. That talent is everything'
    ],
    correctAnswer: 1,
    explanation: 'The passage states they "learn early on that there are no free rides and that they will have to make continuous effort."'
  },
  {
    id: 6,
    paragraphId: 6,
    question: 'What concern do psychologists have about youth sports?',
    options: [
      'A. Children play too many sports',
      'B. Sports are too expensive',
      'C. Excessive emphasis on winning can cause psychological harm',
      'D. Sports take time away from studying'
    ],
    correctAnswer: 2,
    explanation: 'The passage states "children often suffer psychological harm when the emphasis is exclusively on winning."'
  },
  {
    id: 7,
    paragraphId: 7,
    question: 'According to the conclusion, what is the main benefit of sports?',
    options: [
      'A. Keeping bodies in shape',
      'B. Becoming famous',
      'C. Developing useful life traits and character',
      'D. Winning competitions'
    ],
    correctAnswer: 2,
    explanation: 'The passage emphasizes that sports teach self-worth, how to deal with success and failure, and other traits useful in real life.'
  }
];

// Vocabulary exercises
export const vocabularyExercises: VocabularyExercise[] = [
  {
    id: 1,
    type: 'fill-blank',
    question: 'Growing children need _______ and physical stimulation.',
    options: ['inspiration', 'competition', 'vacation', 'celebration'],
    correctAnswer: 'inspiration',
    explanation: 'The text states "Growing children need inspiration and physical stimulation."'
  },
  {
    id: 2,
    type: 'fill-blank',
    question: 'Many lessons remain _______ concepts until made real.',
    options: ['abstract', 'concrete', 'simple', 'difficult'],
    correctAnswer: 'abstract',
    explanation: '"Abstract" means existing in thought but not having physical form - the opposite of concrete.'
  },
  {
    id: 3,
    type: 'fill-blank',
    question: '_______ is crucial for team success.',
    options: ['Cooperation', 'Competition', 'Individual effort', 'Natural talent'],
    correctAnswer: 'Cooperation',
    explanation: 'The text emphasizes cooperation and teamwork as crucial for success.'
  }
];
