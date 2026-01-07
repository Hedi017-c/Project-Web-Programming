// QUESTIONS
const questions = [
 {q:"What does HTML stand for?",o:["Hyper Text Markup Language","High Text Machine Language","Hyperlinks Language","Home Tool Language"],a:0},
 {q:"Which language styles web pages?",o:["HTML","Java","CSS","Python"],a:2},
 {q:"Which runs in the browser?",o:["C++","Java","JavaScript","PHP"],a:2},
 {q:"HTML tag for links?",o:["<link>","<a>","<href>","<url>"],a:1},
 {q:"CSS property for text color?",o:["font-style","color","background","text-align"],a:1},
 {q:"JavaScript is a ___ language.",o:["Markup","Styling","Programming","Database"],a:2},
 {q:"Which tag creates a paragraph?",o:["<div>","<p>","<span>","<h1>"],a:1},
 {q:"Which selector uses # ?",o:["Class","ID","Tag","Universal"],a:1},
 {q:"Which function logs output?",o:["alert()","prompt()","console.log()","print()"],a:2},
 {q:"Which operator assigns value?",o:["=","==","===","!="],a:0}
];

// LOAD SAVED DATA
let index = Number(localStorage.getItem("quizIndex")) || 0;
let score = Number(localStorage.getItem("quizScore")) || 0;
let locked = false;

// ELEMENTS
const screens = document.querySelectorAll(".screen");
const questionEl = document.querySelector(".question");
const options = document.querySelectorAll(".option");
const counter = document.getElementById("counter");
const progress = document.querySelector(".progress-bar");
const scoreText = document.getElementById("score");
const nextBtn = document.querySelector(".next-btn");
const endBtn = document.querySelector(".end-btn");
const restartGameBtn = document.querySelector(".restart-game-btn");
const finalScore = document.getElementById("finalScore");

// BUTTON EVENTS
document.querySelector(".start-btn").onclick = startQuiz;
nextBtn.onclick = nextQuestion;
endBtn.onclick = endQuiz;
restartGameBtn.onclick = restartGame;
document.querySelector(".restart-btn").onclick = restartGame;

// SCREEN SWITCH
function showScreen(i){
    screens.forEach(s=>s.classList.remove("active"));
    screens[i].classList.add("active");
}

// START QUIZ
function startQuiz(){
    showScreen(1);
    loadQuestion();
}

// LOAD QUESTION
function loadQuestion(){
    locked = false;
    const q = questions[index];

    questionEl.textContent = q.q;
    counter.textContent = `Question ${index+1} of ${questions.length}`;
    scoreText.textContent = `Score: ${score}`;
    progress.style.width = `${(index/questions.length)*100}%`;

    options.forEach((btn,i)=>{
        btn.textContent = q.o[i];
        btn.className = "option";
        btn.disabled = false;
        btn.onclick = () => checkAnswer(i);
    });

    nextBtn.style.display = "none";
}

// CHECK ANSWER
function checkAnswer(i){
    if(locked) return;
    locked = true;

    options.forEach(b=>b.disabled=true);

    if(i === questions[index].a){
        options[i].classList.add("correct");
        score++;
    }else{
        options[i].classList.add("wrong");
        options[questions[index].a].classList.add("correct");
    }

    localStorage.setItem("quizIndex", index);
    localStorage.setItem("quizScore", score);

    scoreText.textContent = `Score: ${score}`;
    nextBtn.style.display = "inline-block";
}

// NEXT QUESTION
function nextQuestion(){
    index++;
    localStorage.setItem("quizIndex", index);
    index < questions.length ? loadQuestion() : showResult();
}

// END QUIZ EARLY
function endQuiz(){
    if(confirm("End the quiz now?")){
        localStorage.clear();
        showScreen(2);
        finalScore.textContent = `Quiz Ended Early! Score: ${score} / ${questions.length}`;
    }
}

// RESTART GAME
function restartGame(){
    if(confirm("Restart the quiz from beginning?")){
        index = 0;
        score = 0;
        locked = false;
        localStorage.clear();
        progress.style.width = "0%";
        scoreText.textContent = "Score: 0";
        showScreen(0);
    }
}

// SHOW RESULT
function showResult(){
    showScreen(2);
    finalScore.textContent = `Your Final Score: ${score} / ${questions.length}`;
    localStorage.clear();
}
