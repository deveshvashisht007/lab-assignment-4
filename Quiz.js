
// Quiz Questions and Answers in an Array of Objects
const quiz = [
    { question: "What is the capital of France?", answer: "paris" },
    { question: "Which planet is known as the Red Planet?", answer: "mars" },
    { question: "How many days are there in a week?", answer: "7" },
    { question: "What is the largest mammal on Earth?", answer: "blue whale" },
    { question: "What do bees produce?", answer: "honey" },
    { question: "Who invented the light bulb?", answer: "thomas edison" },
    { question: "What is the fastest land animal?", answer: "cheetah" }
];

// Function to start the quiz
function startQuiz() {
    let score = 0;

    for (let i = 0; i < quiz.length; i++) {
        let userAnswer = prompt((i + 1) + ". " + quiz[i].question);

        // Convert user input for accurate comparison
        if (userAnswer) {
            userAnswer = userAnswer.toLowerCase().trim();
        }

        // Validate answer
        if (userAnswer === quiz[i].answer) {
            alert("Correct! 🎉");
            score++;
        } else {
            alert("Wrong ❌\nCorrect Answer: " + quiz[i].answer);
        }
    }

    // Final Result Display
    alert(
        "🎯 Quiz Completed!\n" +
        "Your Score: " + score + " / " + quiz.length + "\n" +
        "Thanks for playing! 😊"
    );
}

// Start the Quiz
startQuiz();

