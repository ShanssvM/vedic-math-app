export interface Sutra {
  id: string;
  title: string;
  description: string;
  explanation: string;
  teaching: {
    overview: string;
    steps: TeachingStep[];
    examples: Example[];
    tips: string[];
  };
  questions: Question[];
}

export interface TeachingStep {
  id: string;
  title: string;
  content: string;
  formula?: string;
}

export interface Example {
  id: string;
  problem: string;
  solution: string[];
  result: string;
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
    teaching: {
      overview: "Ekadhikena Purvena means 'by one more than the previous one'. This powerful sutra is primarily used for squaring numbers ending in 5 and for certain types of multiplication where the numbers are close to powers of 10.",
      steps: [
        {
          id: "step1",
          title: "Understanding the Base",
          content: "Choose a convenient base (usually a power of 10) that is close to your number. For example, if you're working with 97, choose 100 as your base."
        },
        {
          id: "step2", 
          title: "Calculate the Difference",
          content: "Find how much your number differs from the base. For 97 with base 100, the difference is -3."
        },
        {
          id: "step3",
          title: "Apply the Formula",
          content: "For squaring numbers ending in 5: Take the digit(s) before 5, multiply by one more than itself, then append 25.",
          formula: "For n5²: n × (n+1) followed by 25"
        },
        {
          id: "step4",
          title: "For General Multiplication", 
          content: "When multiplying numbers close to a base, use the cross-difference method with the base as reference."
        }
      ],
      examples: [
        {
          id: "ex1",
          problem: "Find 25²",
          solution: [
            "Number ends in 5, so use the formula",
            "Take the digit before 5: 2",
            "Multiply by one more than itself: 2 × (2+1) = 2 × 3 = 6",
            "Append 25 to get the answer"
          ],
          result: "625"
        },
        {
          id: "ex2",
          problem: "Find 95²",
          solution: [
            "Number ends in 5, so use the formula", 
            "Take the digit before 5: 9",
            "Multiply by one more than itself: 9 × (9+1) = 9 × 10 = 90",
            "Append 25 to get the answer"
          ],
          result: "9025"
        },
        {
          id: "ex3",
          problem: "Find 103 × 107",
          solution: [
            "Both numbers are close to base 100",
            "103 = 100 + 3, 107 = 100 + 7",
            "Cross-add: 103 + 7 = 110 (or 107 + 3 = 110)",
            "Multiply differences: 3 × 7 = 21",
            "Combine: 110 × 100 + 21 = 11000 + 21"
          ],
          result: "11021"
        }
      ],
      tips: [
        "This method works best for numbers ending in 5",
        "Choose the most convenient base (10, 100, 1000, etc.)",
        "Practice with simple examples first before moving to complex ones",
        "The method can be extended to cube calculations as well"
      ]
    },
    questions: [
      {
        id: "eq1",
        text: "What is 35² using the Ekadhikena Purvena method?",
        hint: "Number ends in 5, so use the formula: digit before 5 × (digit + 1), then append 25.",
        correctAnswer: "1225"
      },
      {
        id: "eq2", 
        text: "Calculate 75² using the same principle.",
        hint: "Take 7, multiply by (7+1) = 8, then append 25.",
        correctAnswer: "5625"
      },
      {
        id: "eq3",
        text: "Find 105² using Ekadhikena Purvena.",
        hint: "For 105: 10 × (10+1) = 10 × 11 = 110, then append 25.",
        correctAnswer: "11025"
      }
    ]
  },
  {
    id: "nikhilam",
    title: "Nikhilam Navatashcaramam",
    description: "All from 9 and the last from 10",
    explanation: "Master subtraction and complement arithmetic using this elegant method for quick calculations.",
    teaching: {
      overview: "Nikhilam Navatashcaramam means 'all from 9 and the last from 10'. This sutra is used to find complements and is particularly useful for multiplication of numbers close to powers of 10.",
      steps: [
        {
          id: "step1",
          title: "Understanding Complements",
          content: "A complement is what you need to add to a number to reach the next power of 10. For example, the complement of 734 from 1000 is 266."
        },
        {
          id: "step2",
          title: "Apply the Rule",
          content: "To find the complement: subtract each digit from 9, except the last digit which is subtracted from 10.",
          formula: "For finding complement from 10^n: each digit from 9, last digit from 10"
        },
        {
          id: "step3",
          title: "Working Right to Left",
          content: "Start from the rightmost (units) digit and work your way left, applying the rule to each digit."
        },
        {
          id: "step4",
          title: "Using for Multiplication",
          content: "When multiplying numbers close to a base, find their complements and use the cross-subtraction method."
        }
      ],
      examples: [
        {
          id: "ex1", 
          problem: "Find the complement of 234 from 1000",
          solution: [
            "Apply 'all from 9, last from 10'",
            "Last digit: 10 - 4 = 6",
            "Middle digit: 9 - 3 = 6", 
            "First digit: 9 - 2 = 7",
            "Reading left to right: 766"
          ],
          result: "766"
        },
        {
          id: "ex2",
          problem: "Calculate 97 × 93",
          solution: [
            "Both numbers close to 100, complements are 3 and 7",
            "Cross-subtract: 97 - 7 = 90 (or 93 - 3 = 90)",
            "Multiply complements: 3 × 7 = 21",
            "Result: 90 (hundreds) and 21 (units)",
            "Final answer: 9000 + 21"
          ],
          result: "9021"
        },
        {
          id: "ex3",
          problem: "Find complement of 87 from 100",
          solution: [
            "Apply the rule: all from 9, last from 10",
            "Last digit: 10 - 7 = 3",
            "First digit: 9 - 8 = 1", 
            "Complement is 13"
          ],
          result: "13"
        }
      ],
      tips: [
        "Remember: ALL digits from 9, LAST digit from 10",
        "This method is fastest for mental calculations",
        "Use this for quick subtraction from round numbers",
        "Practice with complements from 100, 1000, etc."
      ]
    },
    questions: [
      {
        id: "nq1",
        text: "Using Nikhilam method, what is the complement of 567 from 1000?",
        hint: "Apply 'all from 9 and the last from 10': 9-5, 9-6, 10-7.",
        correctAnswer: "433"
      },
      {
        id: "nq2",
        text: "Calculate 94 × 96 using Nikhilam Navatashcaramam.",
        hint: "Both numbers close to 100. Complements are 6 and 4. Cross-subtract and multiply complements.",
        correctAnswer: "9024"
      }
    ]
  },
  {
    id: "urdhva",
    title: "Urdhva-Tiryak",
    description: "Vertically and crosswise",
    explanation: "Learn the cross-multiplication method for solving complex multiplication problems with remarkable speed.",
    teaching: {
      overview: "Urdhva-Tiryak means 'vertically and crosswise'. This is the general method for multiplication in Vedic Mathematics, working from right to left with vertical and diagonal multiplications.",
      steps: [
        {
          id: "step1",
          title: "Set Up the Numbers",
          content: "Write the two numbers to be multiplied vertically, aligning them properly for the cross-multiplication process."
        },
        {
          id: "step2",
          title: "Start from the Right",
          content: "Begin multiplication from the rightmost digits, working your way left, combining vertical and cross products.",
          formula: "Work right to left: vertical → cross → vertical"
        },
        {
          id: "step3",
          title: "Apply Cross Multiplication",
          content: "For each position, multiply vertically and crosswise, then add all products for that position."
        },
        {
          id: "step4",
          title: "Handle Carries",
          content: "When the sum in any position exceeds 9, carry over the tens digit to the next position on the left."
        }
      ],
      examples: [
        {
          id: "ex1",
          problem: "Multiply 23 × 47",
          solution: [
            "Set up: 2|3 and 4|7",
            "Units place: 3 × 7 = 21, write 1 carry 2",
            "Tens place: (2 × 7) + (3 × 4) + carry 2 = 14 + 12 + 2 = 28, write 8 carry 2", 
            "Hundreds place: 2 × 4 + carry 2 = 8 + 2 = 10, write 0 carry 1",
            "Result: 1081"
          ],
          result: "1081"
        },
        {
          id: "ex2",
          problem: "Calculate 12 × 34",
          solution: [
            "Set up: 1|2 and 3|4",
            "Units: 2 × 4 = 8",
            "Tens: (1 × 4) + (2 × 3) = 4 + 6 = 10, write 0 carry 1",
            "Hundreds: 1 × 3 + carry 1 = 3 + 1 = 4",
            "Result: 408"
          ],
          result: "408"
        },
        {
          id: "ex3",
          problem: "Find 14 × 23",
          solution: [
            "Set up: 1|4 and 2|3", 
            "Units: 4 × 3 = 12, write 2 carry 1",
            "Tens: (1 × 3) + (4 × 2) + carry 1 = 3 + 8 + 1 = 12, write 2 carry 1",
            "Hundreds: 1 × 2 + carry 1 = 2 + 1 = 3",
            "Result: 322"
          ],
          result: "322"
        }
      ],
      tips: [
        "Always work from right to left",
        "Keep track of carries carefully", 
        "Practice with 2-digit numbers first",
        "This method works for any size multiplication",
        "Draw lines to help visualize the cross-multiplication"
      ]
    },
    questions: [
      {
        id: "uq1",
        text: "Multiply 21 × 34 using the Urdhva-Tiryak method.",
        hint: "Apply vertical and cross multiplication: units (1×4), tens (2×4 + 1×3), hundreds (2×3).",
        correctAnswer: "714"
      },
      {
        id: "uq2",
        text: "Calculate 45 × 67 using vertically and crosswise multiplication.",
        hint: "Work right to left: 5×7, then (4×7 + 5×6), then 4×6, handling carries properly.",
        correctAnswer: "3015"
      },
      {
        id: "uq3",
        text: "Find 13 × 24 using the Urdhva-Tiryak principle.",
        hint: "Units: 3×4=12 (write 2, carry 1), Tens: 1×4 + 3×2 + 1 = 11 (write 1, carry 1), Hundreds: 1×2 + 1 = 3",
        correctAnswer: "312"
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
