const prompt = require("prompt-sync")()
const { startQuiz } = require("./quiz")

const showMenu = () => { 
    let isRunning = true

    while (isRunning) { 
        console.log("==== QUIZ MENU!! ===")
        console.log("1. Start Quiz")
        console.log("2. Exit Quiz")
        
        const choice = prompt("Please Choose an option: ").trim()[0]

        if (choice === '1') {
            startQuiz()
        } else if (choice === '2') {
            isRunning = false
            console.clear()
        } else { 
            console.log(`Hmmm... I don't recognize that. Please try again. `)
        }
    }
}

module.exports = { showMenu}