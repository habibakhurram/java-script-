
// Simple JavaScript Quiz running in the browser console

const quiz = [
    {
        question: "What is the capital of France?",
        options: ["A) London", "B) Paris", "C) Rome", "D) Berlin"],
        answer: "B"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["A) Earth", "B) Mars", "C) Jupiter", "D) Saturn"],
        answer: "B"
    },
    {
        question: "What is the largest ocean on Earth?",
        options: ["A) Atlantic Ocean", "B) Indian Ocean", "C) Arctic Ocean", "D) Pacific Ocean"],
        answer: "D"
    }
];

let score = 0;

quiz.forEach((item, index) => {
    console.log(`Question ${index + 1}: ${item.question}`);
    item.options.forEach(option => console.log(option));

    const userAnswer = prompt(`Enter your answer (A, B, C, or D) for question ${index + 1}:`).toUpperCase();

    if (userAnswer === item.answer) {
        console.log("Correct!");
        score++;
    } else {
        console.log(`Wrong! The correct answer is ${item.answer}.`);
    }
});

console.log(`Your total score is ${score} out of ${quiz.length}.`);
