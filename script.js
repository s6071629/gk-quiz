const quizData = {
  vedic: [
    { 
      question: "Which is the oldest Veda?", 
      options: ["Sama Veda", "Yajur Veda", "Rig Veda", "Atharva Veda"], 
      answer: 2 
    },
    { 
      question: "Which Veda deals mainly with melodies?", 
      options: ["Rig Veda", "Yajur Veda", "Sama Veda", "Atharva Veda"], 
      answer: 2 
    },
    { 
      question: "Which Veda contains magical spells and charms?", 
      options: ["Rig Veda", "Atharva Veda", "Sama Veda", "Yajur Veda"], 
      answer: 1 
    },
    { 
      question: "“Purusha Sukta” belongs to which Veda?", 
      options: ["Rig Veda", "Yajur Veda", "Sama Veda", "Atharva Veda"], 
      answer: 0 
    },
    { 
      question: "Which Veda is known as the Book of Rituals?", 
      options: ["Atharva Veda", "Sama Veda", "Yajur Veda", "Rig Veda"], 
      answer: 2 
    }
  ],
  mythology: [
    {
    question: "In Hindu mythology, who is known as the destroyer in the Trimurti?",
    options: ["Brahma","Vishnu","Indra","Shiva"],
    answer: 3
  },
  {
    question: "Who was the charioteer of Arjuna in the Mahabharata?",
    options: ["Bhishma","Karna","Krishna","Dronocharya"],
    answer: 2
  },
  {
    question: "The nectar of immortality obtained during Samudra Manthan is called:",
    options: ["Soma","Amrita","Madhu","Elixir"],
    answer: 1
  },
  {
    question: "Who wrote the epic Ramayana?",
    options : ["Ved Vyasa","Valmiki","Tulsidas","Kalidas"],
    answer: 1
  },
  {
    question: "In Hindu mythology, who is the king of gods?",
    options : ["Agni","Varuna","Yama","Indra"],
    answer: 3
  },
  ],
  philosophy: [
    {
    question: "Who is known as the “Father of Western Philosophy”?",
    options: ["Plato", "Aristotle", "Socrates", "Descartes"],
    answer: 2
  },
  {
    question: "The statement “I think, therefore I am” was given by:",
    options: ["Immanuel Kant","René Descartes","John Locke","David Hume"],
    answer: 1
  },
  {
    question: "Which branch of philosophy deals with the nature of knowledge?",
    options: ["Ethics","Metaphysics","Epistemology","Logic"],
    answer: 2
  },
  {
    question: "Who wrote the philosophical work “The Republic”?",
    options : ["Aristotle","Socrates","Plato","Epicurus"],
    answer: 2
  },
  {
    question: "Existentialism mainly focuses on:",
    options : ["Scientific reasoning","Moral duties"," Individual freedom and choice","Political systems"],
    answer: 2
  }
  ],
  yoga: [
    {
    question: "Which ancient text is considered the foundational scripture of Yoga?",
    options: ["Bhagavad Gita","Yoga Sutras of Patanjali"," Upanishads","Vedas"],
    answer: 1
  },
  {
    question: "How many limbs (Ashtanga) are described in Patanjali's Yoga?",
    options: ["4","6","8","10"],
    answer: 2
  },
  {
    question: "Which practice primarily focuses on breath control?",
    options: ["Asana","Pratyahara","Dharana","Pranayama"],
    answer: 3
  },
  {
    question: "The term “Dhyana” in meditation refers to:",
    options : ["Physical posture","Breath regulation","Concentration","Continuous meditation"],
    answer: 3
  },
  {
    question: "Which yoga path emphasizes devotion to a personal god?",
    options : ["Karma Yoga","Jnana Yoga","Bhakti Yoga","Raja Yoga"],
    answer: 2
  }
  ]
};

let quiz = [];
let index = 0;
let score = 0;
let selected = null;
let currentCategory = "vedic"; 
let userAnswers = [];

let path = window.location.pathname;
let page = path.substring(path.lastIndexOf('/') + 1); 
let theme = page.split('.')[0]; 
if (quizData[theme]) currentCategory = theme;

startQuiz(currentCategory);

function startQuiz(category) {
  currentCategory = category;
  quiz = quizData[category];
  index = 0;
  score = 0;
  selected = null;
  userAnswers = []; 

  document.getElementById("scoreBox").style.display = "none";
  document.getElementById("question").style.display = "block";
  document.getElementById("options").style.display = "block";

  document.getElementById("nextBtn").style.display = "inline-block";
  document.getElementById("prevBtn").style.display = "inline-block";

  loadQuestion();
}


function loadQuestion() {
  const q = quiz[index];
  document.getElementById("question").innerText = q.question;

  let opts = "";
  q.options.forEach((opt, i) => {
    opts += `<div class="option" onclick="selectOption(${i})">${opt}</div>`;
  });
  document.getElementById("options").innerHTML = opts;

  selected = userAnswers[index] ?? null;
  if (selected !== null) {
    document.querySelectorAll("#options .option")[selected].style.backgroundColor = "#d3f8d3";
  }
}

function selectOption(i) {
  selected = i;
  userAnswers[index] = i; 

  document.querySelectorAll("#options .option").forEach((el, idx) => {
    el.style.background = idx === i ? '#2C4F7C' : '#eee'; 
    el.style.color = idx ===i ? 'white' : '#1e1e1e';
  });
}


function prevQuestion() {
  if (index === 0) return; 
  index--;
  loadQuestion();
}

function nextQuestion() {
  if (selected === null) {
    alert("Please select an option!");
    return;
  }

  if (index < quiz.length - 1) {
    index++;
    loadQuestion();
  } else {
    calculateScore();  
    showScore();
  }
}

function calculateScore() {
  score = 0;
  for (let i = 0; i < quiz.length; i++) {
    if (userAnswers[i] === quiz[i].answer) {
      score++;
    }
  }
}


function showScore() {
  document.getElementById("question").style.display = "none";
  document.getElementById("options").style.display = "none";
  document.getElementById("nextBtn").style.display = "none";
  document.getElementById("prevBtn").style.display = "none";
  document.getElementById("scoreBox").style.display = "block";
  document.getElementById("scoreTitle").innerHTML = `
  <div style="font-size: 48px; margin-bottom: 10px;">🎉</div>
  You scored ${score} out of ${quiz.length}!`;

}

function restartQuiz() {
  index = 0;
  score = 0;
  selected = null;
  userAnswers = [];
  startQuiz(currentCategory);
}

function goHome() {
  window.location.href = "index.html"; 
}
