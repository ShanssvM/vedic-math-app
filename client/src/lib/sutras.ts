export interface Sutra {
  id: string;
  title: string;
  description: string;
  explanation: string;
  questions: Question[];
}

export interface Question {
  id: string;
  text: string;
  hint?: string;
  correctAnswer: string;
}

export const sutras: Sutra[] = [
  {
    id: "ekadhikena",
    title: "Ekadhikena Purvena",
    description: "By one more than the previous one",
    explanation: "Learn multiplication and division techniques using this fundamental principle of increasing by one.",
    questions: [
      {
        id: "eq1",
        text: "What is 97 × 3 using the Ekadhikena Purvena method?",
        hint: "Since 97 is close to 100, use 100 as the base and apply the sutra.",
        correctAnswer: "291"
      },
      {
        id: "eq2", 
        text: "Calculate 89 × 7 using the same principle.",
        hint: "Consider using 90 as your base number for easier calculation.",
        correctAnswer: "623"
      },
      {
        id: "eq3",
        text: "Find the square of 104 using Ekadhikena Purvena.",
        hint: "Apply the method for numbers slightly above a round base like 100.",
        correctAnswer: "10816"
      }
    ]
  },
  {
    id: "nikhilam",
    title: "Nikhilam Navatashcaramam",
    description: "All from 9 and the last from 10",
    explanation: "Master subtraction and complement arithmetic using this elegant method for quick calculations.",
    questions: [
      {
        id: "nq1",
        text: "Using Nikhilam method, what is the complement of 734?",
        hint: "Apply 'all from 9 and the last from 10' to find the complement from 1000.",
        correctAnswer: "266"
      },
      {
        id: "nq2",
        text: "Calculate 97 × 93 using Nikhilam Navatashcaramam.",
        hint: "Both numbers are close to 100, use the base-complement method.",
        correctAnswer: "9021"
      }
    ]
  },
  {
    id: "urdhva",
    title: "Urdhva-Tiryak",
    description: "Vertically and crosswise",
    explanation: "Learn the cross-multiplication method for solving complex multiplication problems with remarkable speed.",
    questions: [
      {
        id: "uq1",
        text: "Multiply 23 × 47 using the Urdhva-Tiryak method.",
        hint: "Apply vertical and cross multiplication systematically.",
        correctAnswer: "1081"
      },
      {
        id: "uq2",
        text: "Calculate 132 × 241 using vertically and crosswise multiplication.",
        hint: "Work through each step of the cross multiplication process.",
        correctAnswer: "31812"
      },
      {
        id: "uq3",
        text: "Find 86 × 94 using the Urdhva-Tiryak principle.",
        hint: "Use the systematic vertical and crosswise approach for two-digit numbers.",
        correctAnswer: "8084"
      }
    ]
  }
];

export const getSutraById = (id: string): Sutra | undefined => {
  return sutras.find(sutra => sutra.id === id);
};

export const checkAnswer = (questionId: string, userAnswer: string): boolean => {
  for (const sutra of sutras) {
    const question = sutra.questions.find(q => q.id === questionId);
    if (question) {
      return question.correctAnswer.toLowerCase().trim() === userAnswer.toLowerCase().trim();
    }
  }
  return false;
};
