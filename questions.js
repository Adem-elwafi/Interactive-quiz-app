// Quiz questions data
const quizQuestions = [
  {
    question: "Which of the following is NOT a JavaScript data type?",
    answers: [
      "String",
      "Boolean",
      "Number",
      "Float"
    ],
    correct: 3, // Index of the correct answer (0-based)
    explanation: "JavaScript has 'Number' type which represents both integer and floating-point numbers."
  },
  {
    question: "What does CSS stand for?",
    answers: [
      "Cascading Style Sheets",
      "Creative Style System",
      "Computer Style Sheets",
      "Colorful Style Syntax"
    ],
    correct: 0,
    explanation: "CSS stands for Cascading Style Sheets, which is used for styling web pages."
  },
  {
    question: "Which HTML5 element is used for the most important heading?",
    answers: [
      "<heading>",
      "<h1>",
      "<head>",
      "<h6>"
    ],
    correct: 1,
    explanation: "<h1> is the HTML element used for the most important heading on a page."
  },
  {
    question: "What is the correct way to declare a JavaScript variable?",
    answers: [
      "variable name;",
      "v name;",
      "var name;",
      "variable = name;"
    ],
    correct: 2,
    explanation: "In JavaScript, variables can be declared using 'var', 'let', or 'const'."
  },
  {
    question: "Which of the following is NOT a valid CSS selector?",
    answers: [
      ".class",
      "#id",
      "element",
      "*selector*"
    ],
    correct: 3,
    explanation: "The asterisk (*) is a valid selector, but '*selector*' is not a valid CSS selector syntax."
  },
  {
    question: "What does the 'this' keyword refer to in JavaScript?",
    answers: [
      "The current function",
      "The global object",
      "The object that the function is a property of",
      "The parent element"
    ],
    correct: 2,
    explanation: "In JavaScript, 'this' refers to the object that the function is a property of."
  },
  {
    question: "Which method is used to add an element to the end of an array?",
    answers: [
      "array.push()",
      "array.pop()",
      "array.shift()",
      "array.unshift()"
    ],
    correct: 0,
    explanation: "The push() method adds one or more elements to the end of an array."
  },
  {
    question: "What is the purpose of the 'alt' attribute in an image tag?",
    answers: [
      "To provide alternative text if the image cannot be displayed",
      "To add a title to the image",
      "To specify the image source",
      "To set the image alignment"
    ],
    correct: 0,
    explanation: "The 'alt' attribute provides alternative text for screen readers and when the image cannot be displayed."
  },
  {
    question: "Which CSS property is used to change the text color?",
    answers: [
      "text-color",
      "font-color",
      "color",
      "text-style"
    ],
    correct: 2,
    explanation: "The 'color' property is used to set the color of text in CSS."
  },
  {
    question: "What is the correct way to write a comment in JavaScript?",
    answers: [
      "<!-- This is a comment -->",
      "/* This is a comment */",
      "// This is a comment",
      "Both 2 and 3 are correct"
    ],
    correct: 3,
    explanation: "JavaScript supports both single-line (//) and multi-line (/* */) comments."
  }
];

// Shuffle function to randomize questions
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Export the shuffled questions (limiting to 10 questions total)
const questions = shuffleArray([...quizQuestions]).slice(0, 10);
