// DOM Elements
const questionElement = document.getElementById('question');
const answersContainer = document.getElementById('answers');
const feedbackElement = document.getElementById('feedback');
const nextButton = document.getElementById('next-btn');
const restartButton = document.getElementById('restart-btn');
const scoreElement = document.querySelector('.score span');
const currentQuestionElement = document.getElementById('current-question');
const totalQuestionsElement = document.getElementById('total-questions');
const progressBar = document.querySelector('.progress-bar');
const resultsModal = document.getElementById('results-modal');
const finalScoreElement = document.getElementById('final-score');
const maxScoreElement = document.getElementById('max-score');

// Quiz state
let currentQuestionIndex = 0;
let score = 0;
let quizComplete = false;

// Initialize the quiz
function initQuiz() {
  // Display total number of questions
  totalQuestionsElement.textContent = questions.length;
  
  // Load the first question
  loadQuestion();
  
  // Set up event listeners
  nextButton.addEventListener('click', nextQuestion);
  restartButton.addEventListener('click', restartQuiz);
}

// Load a question into the UI
function loadQuestion() {
  // Reset UI state
  resetState();
  
  // Get current question
  const currentQuestion = questions[currentQuestionIndex];
  
  // Update question counter
  currentQuestionElement.textContent = currentQuestionIndex + 1;
  
  // Update progress bar
  updateProgressBar();
  
  // Set question text
  questionElement.textContent = currentQuestion.question;
  
  // Create answer buttons
  currentQuestion.answers.forEach((answer, index) => {
    const button = document.createElement('button');
    button.className = 'answer-btn';
    button.textContent = answer;
    button.dataset.index = index;
    button.addEventListener('click', selectAnswer);
    answersContainer.appendChild(button);
  });
  
  // Disable next button until an answer is selected
  nextButton.disabled = true;
}

// Reset the UI state for a new question
function resetState() {
  // Clear previous answers
  answersContainer.innerHTML = '';
  
  // Hide feedback
  feedbackElement.textContent = '';
  feedbackElement.className = 'feedback';
  
  // Disable next button
  nextButton.disabled = true;
}

// Handle answer selection
function selectAnswer(e) {
  const selectedButton = e.target;
  const selectedAnswer = parseInt(selectedButton.dataset.index);
  const currentQuestion = questions[currentQuestionIndex];
  
  // Disable all answer buttons
  const answerButtons = document.querySelectorAll('.answer-btn');
  answerButtons.forEach(button => {
    button.disabled = true;
  });
  
  // Check if answer is correct
  const isCorrect = selectedAnswer === currentQuestion.correct;
  
  // Update UI based on answer
  if (isCorrect) {
    selectedButton.classList.add('correct');
    score++;
    scoreElement.textContent = score;
    showFeedback('Correct!', true);
  } else {
    selectedButton.classList.add('incorrect');
    // Highlight correct answer
    answerButtons[currentQuestion.correct].classList.add('correct');
    showFeedback(`Incorrect. ${currentQuestion.explanation}`, false);
  }
  
  // Enable next button
  nextButton.disabled = false;
  
  // Update score
  scoreElement.textContent = score;
}

// Show feedback for the selected answer
function showFeedback(message, isCorrect) {
  feedbackElement.textContent = message;
  feedbackElement.className = `feedback show ${isCorrect ? 'correct' : 'incorrect'}`;
}

// Update the progress bar
function updateProgressBar() {
  const progress = ((currentQuestionIndex) / questions.length) * 100;
  progressBar.style.width = `${progress}%`;
}

// Load the next question or show results
function nextQuestion() {
  currentQuestionIndex++;
  
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

// Show the final results
function showResults() {
  quizComplete = true;
  
  // Update final score
  finalScoreElement.textContent = score;
  maxScoreElement.textContent = questions.length;
  
  // Show results modal
  resultsModal.classList.add('show');
  
  // Hide quiz container
  document.querySelector('.quiz-container').style.display = 'none';
}

// Restart the quiz
function restartQuiz() {
  // Reset quiz state
  currentQuestionIndex = 0;
  score = 0;
  quizComplete = false;
  
  // Reset UI
  scoreElement.textContent = '0';
  resultsModal.classList.remove('show');
  document.querySelector('.quiz-container').style.display = 'block';
  
  // Shuffle questions for a new attempt
  shuffleArray(questions);
  
  // Load first question
  loadQuestion();
}

// Initialize the quiz when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', initQuiz);
