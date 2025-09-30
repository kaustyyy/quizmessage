// --- 1. CONFIGURATION: CUSTOMIZE THE QUIZ QUESTIONS AND NAMES! ---

// Your core, shared message that will appear in all tiers.
const CORE_MESSAGE = `
I just wanted to tell you ki how much I miss you abhi. Honestly, this distance sucks and merese ni horaha. Every day feels completely empty without you with me, the way we talk, you bullying me, THE SMILE. I keep thinking about our last day together — the hug, the way we just sat infront of the pani puri wala, photos, and even the silly bkc we did timezone me. Those memories are what get me through the time until we are meeting again. I am done with ebing ghar and now i wanrt to meet meri cutie. You are hamesha on my mind. Knowing that you're there mere liye helps, but it doesn't stop me from wishing you were right next to me, hugging me abhi. You were supposed to be a part of mera din but lady, you ARE MY DAY ab and any activity without you in it sucks and each second is heavy on me without you. Not being able to hear your awaz is scaring me as i would never be able to live tumahre bina ab.
`;

// Message for perfect score
const SECRET_MESSAGE_PERFECT = 
`My Smart Cutu! 🎉
Getting sare questions sahi just proves how connected we are. I love how well you remember every detail of our story. (proud of you)

Now, claim your reward:
${CORE_MESSAGE}
I miss you BAHUT BAHUT BAHUT
Your Kaustubh❤️`; 

// Message for good score
const SECRET_MESSAGE_GOOD = 
`Almost Perfect! You got most of them! 😊
A few slipped by, but your dil is clearly in the right place, which is right here mere sath.

${CORE_MESSAGE}
Thinking of you always.
XOXO`;

// Message for half or less score (including zero)
const SECRET_MESSAGE_ZERO = 
`Hey, it's okay, my love! I guess I made the questions too hard! 😉
The real answer is: I love you more than any memory quiz could ever measure. The distance can't beat us.

${CORE_MESSAGE}
Come back soon. Kaustubh❤️`; 

// CUSTOMIZE YOUR QUESTIONS, ANSWERS, and the correct option index (0, 1, 2, or 3)
const quiz = [
    {
        question: "Where did we have our first kiss?",
        options: ["The park bench", "Canteen table", "The movie hall", "A coffee shop"],
        correctIndex: 1, // Change this number (0-3) to match the correct answer in the options array
    },
    {
        question: "What is the date of our anniversary?",
        options: ["09/07", "03/07", "29/07", "28/07"],
        correctIndex: 2, // Change this number
    },
    {
        question: "What small, silly nickname do I use for you, that i know you love?",
        options: ["Meri Jaan", "Butki", "Tingu", "Baby"],
        correctIndex: 0, // Change this number
    }, // <--- THE MISSING COMMA IS ADDED HERE!
    {
        question: "Where did we go on our first date?",
        options: ["Glaze", "Bombai", "Oberoi", "Ekaiva"],
        correctIndex: 3, // Change this number (0-3) to match the correct answer in the options array
    },
    {
        question: "Favourite activity of us according to me? (trust me there is no right answer to this)",
        options: ["Holding hands", "You sleeping on my shoulder", "You holding my finger", "Hugging tightly"],
        correctIndex: 3, // Change this number (0-3) to match the correct answer in the options array
    },

    // Add more question objects here using the same format!
];

// ------------------------------------------

let currentQuestionIndex = 0;
let score = 0;
let questionAnswered = false; 

// --- DOM Elements ---
const introScreen = document.getElementById('introScreen');
const quizContent = document.getElementById('quizContent');
const quizContainer = document.getElementById('quizContainer');
const feedbackEl = document.getElementById('feedback');
const nextButton = document.getElementById('nextButton');
const resultContainer = document.getElementById('resultContainer');
const finalMessageEl = document.getElementById('finalMessage');


// --- Game Flow Functions ---

function startQuiz() {
    introScreen.classList.add('hidden');
    quizContent.classList.remove('hidden');
    loadQuestion();
}

function loadQuestion() {
    if (currentQuestionIndex >= quiz.length) {
        showResult();
        return;
    }
    
    questionAnswered = false;
    nextButton.disabled = true;
    nextButton.textContent = "Answer First";
    feedbackEl.textContent = "";

    const q = quiz[currentQuestionIndex];
    
    let html = `<div class="question">${q.question}</div>`;
    html += `<div class="options-container">`;
    
    q.options.forEach((option, index) => {
        html += `<div class="option" onclick="checkAnswer(${index}, this, ${currentQuestionIndex})">${option}</div>`;
    });

    html += `</div>`;
    quizContainer.innerHTML = html;
}

function checkAnswer(selectedIndex, element, qIndex) {
    const q = quiz[qIndex];
    const options = document.querySelectorAll('.option');

    // 1. Reset all options to default state before checking
    options.forEach(opt => {
        opt.classList.remove('correct', 'incorrect');
        opt.style.pointerEvents = 'auto'; 
    });
    feedbackEl.textContent = "";

    if (selectedIndex === q.correctIndex) {
        // --- CORRECT ANSWER LOGIC ---
        
        // Only increment score if this is the first time selecting the correct answer for this question
        if (!questionAnswered) {
             score++; 
        }
        
        questionAnswered = true; 
        element.classList.add('correct');
        feedbackEl.textContent = "Correct! You remember sab kuch! ❤️";
        
        // 2. ENABLE the Continue button
        nextButton.disabled = false;
        nextButton.textContent = "Next Question";
        
        // 3. Disable clicks on all options (since the answer is found)
        options.forEach(opt => opt.style.pointerEvents = 'none');


    } else {
        // --- WRONG ANSWER LOGIC ---
        questionAnswered = false; 
        
        element.classList.add('incorrect');
        feedbackEl.textContent = "Wrong answer, gaddar! 🤔";
        
        // 4. KEEP the Continue button DISABLED
        nextButton.disabled = true;
        nextButton.textContent = "Answer First";
    }
}

function nextQuestion() {
    // Only proceed if the correct answer has been selected
    if (!questionAnswered) {
        feedbackEl.textContent = "Please select the correct answer to continue.";
        return;
    }
    currentQuestionIndex++;
    loadQuestion();
}

function showResult() {
    quizContent.classList.add('hidden');
    
    let messageToDisplay;
    
    // Determine the message based on the score
    if (score === quiz.length) {
        messageToDisplay = SECRET_MESSAGE_PERFECT;
    } else if (score >= quiz.length / 2) {
        messageToDisplay = SECRET_MESSAGE_GOOD;
    } else {
        // Half or less correct (including zero)
        messageToDisplay = SECRET_MESSAGE_ZERO;
    }

    finalMessageEl.textContent = messageToDisplay;
    
    // Customize the heading based on success
    resultContainer.querySelector('h2').textContent = `You got ${score} out of ${quiz.length} right! Message Unlocked!`;
    resultContainer.classList.remove('hidden');
}