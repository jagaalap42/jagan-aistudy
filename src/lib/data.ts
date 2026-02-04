export type QuizTopic = {
    id: string;
    name: string;
    description: string;
    icon: string;
}

export type Quiz = {
  id: string;
  topic: string;
  score: number;
  total: number;
  timestamp: string;
  questions: QuizQuestion[];
};

export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: string;
  userAnswer?: string;
  explanation: string;
};

export const topics: QuizTopic[] = [
  {
    id: 'algebra',
    name: 'Algebra',
    description: 'Test your knowledge on fundamental algebraic concepts.',
    icon: 'Sigma',
  },
  {
    id: 'world-history',
    name: 'World History',
    description: 'Explore key events and figures from across the globe.',
    icon: 'Globe',
  },
  {
    id: 'biology',
    name: 'Biology',
    description: 'Dive into the study of life and living organisms.',
    icon: 'Dna',
  },
  {
    id: 'literature',
    name: 'Literature',
    description: 'Challenge your understanding of classic literary works.',
    icon: 'BookOpen',
  },
];

export const quizQuestions: { [key: string]: QuizQuestion[] } = {
  algebra: [
    {
      question: 'What is the value of x in the equation 2x + 3 = 7?',
      options: ['1', '2', '3', '4'],
      correctAnswer: '2',
      explanation: 'To solve for x, first subtract 3 from both sides to get 2x = 4. Then, divide by 2 to get x = 2.',
    },
    {
      question: 'What is the slope of the line y = 3x - 2?',
      options: ['3', '-2', '1', '0'],
      correctAnswer: '3',
      explanation: 'In the slope-intercept form y = mx + b, "m" represents the slope. Here, m = 3.',
    },
    {
      question: 'Factor the expression: x² + 5x + 6',
      options: ['(x+2)(x+3)', '(x+1)(x+6)', '(x-2)(x-3)', '(x+5)(x+1)'],
      correctAnswer: '(x+2)(x+3)',
      explanation: 'You need to find two numbers that add up to 5 and multiply to 6. These numbers are 2 and 3.',
    },
  ],
  'world-history': [
    {
      question: 'In what year did World War II end?',
      options: ['1942', '1945', '1950', '1939'],
      correctAnswer: '1945',
      explanation: 'World War II ended in 1945 with the surrender of the Axis powers.',
    },
    {
        question: 'The Renaissance began in which country?',
        options: ['France', 'Spain', 'Italy', 'England'],
        correctAnswer: 'Italy',
        explanation: 'The Renaissance is a period in European history that began in 14th-century Italy as a cultural movement.'
    }
  ],
  biology: [
    {
      question: 'What is the powerhouse of the cell?',
      options: ['Nucleus', 'Ribosome', 'Mitochondrion', 'Chloroplast'],
      correctAnswer: 'Mitochondrion',
      explanation: 'Mitochondria are responsible for generating most of the cell\'s supply of adenosine triphosphate (ATP), used as a source of chemical energy.',
    },
     {
      question: 'What is the process by which plants use sunlight to create food?',
      options: ['Respiration', 'Photosynthesis', 'Transpiration', 'Germination'],
      correctAnswer: 'Photosynthesis',
      explanation: 'Photosynthesis is the process used by plants, algae, and certain bacteria to harness energy from sunlight into chemical energy.',
    },
  ],
  literature: [
    {
        question: 'Who wrote "To Kill a Mockingbird"?',
        options: ['Harper Lee', 'J.K. Rowling', 'George Orwell', 'F. Scott Fitzgerald'],
        correctAnswer: 'Harper Lee',
        explanation: '"To Kill a Mockingbird" is a novel by Harper Lee published in 1960. It was immediately successful, winning the Pulitzer Prize.'
    },
    {
        question: 'In Shakespeare\'s "Romeo and Juliet", which family does Juliet belong to?',
        options: ['Montague', 'Capulet', 'Verona', 'Escalus'],
        correctAnswer: 'Capulet',
        explanation: 'The play is centered on the feud between two families: the Montagues (Romeo\'s family) and the Capulets (Juliet\'s family).'
    }
  ]
};

export const quizHistory: Quiz[] = [
  {
    id: 'q1',
    topic: 'Algebra',
    score: 2,
    total: 3,
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    questions: [
      {
        ...quizQuestions.algebra[0],
        userAnswer: '2',
      },
      {
        ...quizQuestions.algebra[1],
        userAnswer: '1',
      },
      {
        ...quizQuestions.algebra[2],
        userAnswer: '(x+2)(x+3)',
      },
    ],
  },
  {
    id: 'q2',
    topic: 'World History',
    score: 2,
    total: 2,
    timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    questions: [
        { ...quizQuestions['world-history'][0], userAnswer: '1945'},
        { ...quizQuestions['world-history'][1], userAnswer: 'Italy'}
    ]
  },
  {
    id: 'q3',
    topic: 'Biology',
    score: 1,
    total: 2,
    timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    questions: [
        { ...quizQuestions.biology[0], userAnswer: 'Mitochondrion'},
        { ...quizQuestions.biology[1], userAnswer: 'Respiration'}
    ]
  },
];
