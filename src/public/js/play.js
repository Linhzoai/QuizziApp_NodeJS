// Get quiz data from HTML
const quizDataElement = document.getElementById("quiz-data");
let data_question = quizDataElement ? JSON.parse(quizDataElement.textContent) : [];
function shuffleData(data) {
  const temp = [...data];
  const result = [];
  while (temp.length > 0) {
    const random = Math.floor(Math.random() * temp.length);
    result.push(temp[random]);
    temp.splice(random, 1); // loại bỏ phần tử đã dùng
  }

  return result;
}
data_question=shuffleData(data_question);
// DOM Elements
const timer_progress = document.querySelector(".timer_progress");
const answer = document.querySelectorAll(".answer");
const question = document.querySelector(".question");
const progress_score = document.querySelectorAll(".score");
const container_score = document.querySelector(".container_end");
const container_body = document.querySelector(".container_body");
const container_start = document.querySelector(".container_start");
const button_start = document.querySelector(".button_start");
const btn_again = document.querySelector(".btn_again");
const btn_comeback = document.querySelector(".btn_comeback");
// Game Settings
const LIMIT_TIME = 15;
let limit_time = LIMIT_TIME;
let timer_itv = null;
let current_question = 0;
let score = 0;

//Again button event
btn_again.addEventListener("click", () => {
  reset_program();
});

// Start button event
button_start.addEventListener("click", () => {
  container_body.style.display = "block";
  container_start.style.display = "none";
  game_play();
});

// Render Question
function renderQuestion() {
  question.textContent ="Câu " + (current_question + 1) + ": " + data_question[current_question].question;
  data_question[current_question].option=shuffleData(data_question[current_question].option);
  answer.forEach((item, index) => {
    item.textContent = data_question[current_question].option[index];
  });
  progress_score[0].textContent = score;
}

// Start Timer
function startTimer() {
  limit_time = LIMIT_TIME;
  timer_itv = setInterval(() => {
    limit_time--;
    if (limit_time < 10) {
      timer_progress.style.backgroundColor = "#ffc107";
    }
    if (limit_time < 5) {
      timer_progress.style.backgroundColor = "#f44336";
      timer_progress.classList.add("pulse");
    }
    timer_progress.style.width = `${(limit_time / LIMIT_TIME) * 100}%`;
    if (limit_time <= 0) {
      answer.forEach((item) => {
        item.disabled = true;
        item.classList.add("no-active");
        if (item.textContent === data_question[current_question].answer) {
          item.classList.add("wrong");
        }
      });
      setTimeout(() => {
        current_question++;
        game_play();
      }, 1000);
    }
  }, 1000);
}
function reset_program() {
  current_question = 0;
  score = 0;
  container_score.style.display = "none";
  container_body.style.display ="block";
  game_play();
  
}
// Reset Timer
function resetTimer() {
  clearInterval(timer_itv);
  limit_time = LIMIT_TIME;
  timer_progress.style.transition = "none";
  timer_progress.style.width = "100%";
  timer_progress.classList.remove("pulse");
  timer_progress.offsetHeight;
  timer_progress.style.transition = "width 1s linear";
  timer_progress.style.backgroundColor = "#09ec5c";
  answer.forEach((item) => {
    item.classList.remove("no-active");
    item.classList.remove("right");
    item.classList.remove("wrong");
    item.disabled = false;
  });
}

// Answer Click Events
answer.forEach((item) => {
  item.addEventListener("click", () => {
    clearInterval(timer_itv);
    answer.forEach((item) => {
      item.classList.remove("right");
      item.classList.remove("wrong");
      item.classList.add("no-active");
      item.disabled = true;
    });
    if (item.textContent == data_question[current_question].answer) {
      item.classList.add("right");
      item.classList.remove("no-active");
      score++;
    } else {
      item.classList.add("wrong");
      item.classList.remove("no-active");
    }
    setTimeout(() => {
      current_question++;
      game_play();
    }, 500);
  });
});

// Game Play Function
const game_play = () => {
  resetTimer();
  if (current_question < data_question.length) {
    renderQuestion();
    startTimer();
  } else {
    progress_score[1].textContent = score;
    container_score.style.display = "block";
    container_body.style.display = "none";
  }
};
btn_comeback.addEventListener("click", () => {
  window.location.href = "/courses";  
  }
);
