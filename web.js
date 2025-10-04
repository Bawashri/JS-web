const questionsData = [
   { question: "What is 2 + 2?", options: [2, 3, 4, 5], answer: 4 },
  { question: " How many months are there in a year?", options: [15,20,12,16], answer: 15 },
  { question: "How many colours are there in a rainbow?", options: [2, 4, 6,7], answer: 7},
  { question: "What is 9 / 3?", options: [2, 3, 4, 5], answer: 3 },
  { question: "What is 7 + 8?", options: [12, 14, 15, 16], answer: 15 }
];

let userData = {};
let selectedQuestions = [];

function register() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const age = parseInt(document.getElementById("age").value);
  const error = document.getElementById("regError");

  try {
    if (!name || !email || isNaN(age)) throw "All fields are required.";
    if (age < 12) throw "Age must be 12 or above.";

    userData = { name, email, age };
    error.textContent = "";
    document.getElementById("registration").classList.add("hidden");
    document.getElementById("quiz").classList.remove("hidden");

    generateQuiz();
  } catch (err) {
    error.textContent = err;
  }
}

function generateQuiz() {
  const container = document.getElementById("questions");
  container.innerHTML = "";
  selectedQuestions = [];

  while (selectedQuestions.length < 3) {
    const rand = Math.floor(Math.random() * questionsData.length);
    if (!selectedQuestions.includes(rand)) selectedQuestions.push(rand);
  }

  selectedQuestions.forEach((index, i) => {
    const q = questionsData[index];
    const div = document.createElement("div");
    div.innerHTML = `<p>${i + 1}. ${q.question}</p>` +
      q.options.map((opt, j) =>
        `<label><input type="radio" name="q${i}" value="${j}"> ${opt}</label><br>`
      ).join("");
    container.appendChild(div);
  });
}

function submitQuiz() {
  const loading = document.getElementById("loading");
  loading.textContent = "Calculating result…";

  new Promise((resolve) => {
    setTimeout(() => {
      let score = 0;
      selectedQuestions.forEach((index, i) => {
        const correct = questionsData[index].answer;
        const selected = document.querySelector(`input[name="q${i}"]:checked`);
        if (selected && parseInt(selected.value) === correct) score += 1;
      });

      const percentage = (score / 3) * 100;
      let grade = "D";
      if (percentage >= 90) grade = "A";
      else if (percentage >= 75) grade = "B";
      else if (percentage >= 50) grade = "C";

      const timestamp = new Date().toLocaleString();
      const resultData = {
        ...userData,
        score,
        percentage: `${percentage.toFixed(2)}%`,
        grade,
        timestamp
      };

      resolve(resultData);
    }, Math.random() * 1000 + 2000); 
  }).then(result => {
    loading.textContent = "";
    document.getElementById("quiz").classList.add("hidden");
    document.getElementById("results").classList.remove("hidden");

    document.getElementById("summary").innerHTML =
      `<p>Total Marks: ${result.score}/3</p>
       <p>Percentage: ${result.percentage}</p>
       <p>Grade: ${result.grade}</p>
       <p>Timestamp: ${result.timestamp}</p>`;

    document.getElementById("result").textContent = JSON.stringify(result, null, 2);
  });
}