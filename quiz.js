const prompt = require("prompt-sync")()

const questions = [
    {

        question: 'Which planet is known as the Red Planet?',
        choices: [
            'A. Venus', 'B. Mars', 'C. Jupiter', 'D. Saturn'
        ],
        answer : 'B'
    },
    {

        question: 'Who wrote the novel 1984?',
        choices: [
            'A. Ray Bradbury', 'B. J. D. Salinger', 'C. George Orwell', 'D. Toni Morrison'
        ],
        answer : 'C'
    },
    {

        question: 'What is the chemical symbol for gold?',
        choices: [
            'A. Gd', 'B. Gl', 'C. Ag', 'D. Au'
        ],
        answer : 'D'
    },
    {

        question: 'The ancient city of Rome was built along the ______ river',
        choices: [
            'A. Euphrates', 'B. Nile', 'C. Tiber', 'D. Mississippi'
        ],
        answer : 'C'
    },
    {

        question: 'Which noble gas, was discovered in 1898 from the residue of liquid air, and has an atomic number of 54',
        choices: [
            'A. Xenon', 'B. Helium', 'C. Neon', 'D. Radon'
        ],
        answer : 'A'
    }

]

let score = 0

const startQuiz = () => {
    score = 0
    console.clear()
    console.log('Welcome to Quizbowl!! Try your best!!')

    for (let i = 0; i < questions.length; i++) {
        const curr = questions[i]
        console.log(`Question ${i + 1}: ${curr.question}`)
        curr.choices.forEach(choice => console.log(choice))

        const answer = prompt('Your answer (A, B, C, D): ').toUpperCase().trim()[0]

        if (answer === curr.answer) {
            console.log(`Wow! That's... correct!`)
            score++
        } else {
            console.log(`Oops... Incorrect. The correct answer was ${curr.answer}, but moving on!!`)
        }
    }
    const percent = ((score / questions.length) * 100).toFixed(0)
   console.log(`You finished the quiz! Your score is.... ${score}/${questions.length}(${percent}%)!`)
   
    
}

module.exports = { startQuiz, questions }
