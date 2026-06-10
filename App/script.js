// Simple 5-Question Array Data
const basicQuestions = [
  { q: "Which keyword creates a constant variable?", options: ["var", "let", "const", "make"], a: 2 },
  { q: "How do you write a single line comment?", options: ["<!-- -->", "//", "/* */", "#"], a: 1 },
  { q: "What is the output of console.log(typeof 'Hello')?", options: ["string", "number", "object", "undefined"], a: 0 },
  { q: "Which statement checks if two values are strictly equal?", options: ["=", "==", "===", "->"], a: 2 },
  { q: "How do you call a function named 'myFunction'?", options: ["call myFunction()", "myFunction()", "run myFunction", "myFunction(void)"], a: 1 }
];

let currentQuestionIndex = 0;
let userScore = 0;
let isLoggedIn = false;

// Basic View Router Switcher
function showView(viewId) {
  if (!isLoggedIn && viewId !== 'auth') return;
  
  document.querySelectorAll('.view-section').forEach(section => section.classList.remove('active'));
  document.getElementById('view-' + viewId).classList.add('active');
  
  if(viewId === 'practice') {
    document.getElementById('view-practice').classList.add('wide');
  } else {
    document.getElementById('view-practice').classList.remove('wide');
  }
}

// Authentication Handlers
function handleLogin(event) {
  event.preventDefault();
  isLoggedIn = true;
  document.getElementById('nav-menu').style.display = 'flex';
  showView('dashboard');
}

function logout() {
  isLoggedIn = false;
  document.getElementById('nav-menu').style.display = 'none';
  showView('auth');
}

// Quiz Core Engine Logic
function startQuiz() {
  currentQuestionIndex = 0;
  userScore = 0;
  showView('quiz');
  loadQuestion();
}

function loadQuestion() {
  document.getElementById('next-btn').style.display = 'none';
  const progressText = `Question ${currentQuestionIndex + 1} of ${basicQuestions.length}`;
  document.getElementById('quiz-progress').textContent = progressText;
  document.getElementById('quiz-score').textContent = `Score: ${userScore}`;

  const currentQuestion = basicQuestions[currentQuestionIndex];
  document.getElementById('quiz-question').textContent = currentQuestion.q;

  const optionsDiv = document.getElementById('quiz-options');
  optionsDiv.innerHTML = '';

  currentQuestion.options.forEach((optionText, index) => {
    const btn = document.createElement('button');
    btn.className = 'opt';
    btn.textContent = optionText;
    btn.onclick = () => selectOption(btn, index);
    optionsDiv.appendChild(btn);
  });
}

function selectOption(selectedBtn, selectedIndex) {
  const currentQuestion = basicQuestions[currentQuestionIndex];
  const allOptionButtons = document.getElementById('quiz-options').getElementsByClassName('opt');

  // Disable button clicks after selecting an option
  for (let btn of allOptionButtons) {
    btn.onclick = null;
  }

  if (selectedIndex === currentQuestion.a) {
    selectedBtn.classList.add('correct');
    userScore++;
    document.getElementById('quiz-score').textContent = `Score: ${userScore}`;
  } else {
    selectedBtn.classList.add('wrong');
    allOptionButtons[currentQuestion.a].classList.add('correct'); // Highlight true match
  }

  document.getElementById('next-btn').style.display = 'block';
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < basicQuestions.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

// Result Assessment Metrics
function showResults() {
  showView('result');
  document.getElementById('final-score').textContent = `${userScore} / ${basicQuestions.length}`;
  
  const fillBar = document.getElementById('score-fill-bar');
  const messageText = document.getElementById('result-message');
  const percentage = (userScore / basicQuestions.length) * 100;

  fillBar.className = 'score-fill'; // Clear previous states

  if (userScore >= 4) {
    messageText.textContent = "Good Performance!";
    fillBar.classList.add('good-fill');
  } else if (userScore >= 2) {
    messageText.textContent = "Average Performance.";
    fillBar.classList.add('good-fill');
  } else {
    messageText.textContent = "Failed. Try Again!";
    fillBar.classList.add('bad-fill');
  }

  setTimeout(() => {
    fillBar.style.width = percentage + '%';
  }, 100);
}

// Side Tab System Controller
function openTab(event, tabId) {
  document.querySelectorAll('.pane').forEach(pane => pane.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));

  document.getElementById(tabId).classList.add('active');
  event.currentTarget.classList.add('active');
}