import { evaluate } from './expressionParser.js';
function createButton(buttonText) {
    let button = document.createElement('button');
    button.textContent = buttonText;
    button.classList.add('calcButton');
    button.addEventListener('click', (event) => {
        const buttonText = event.target.textContent;
        let calcPrompt = document.getElementById('prompt');
        calcPrompt.value += buttonText;
        calcPrompt.focus();
    });
    return button;
}
const calculatorLayout = [
    ['7', '8', '9', '÷'],
    ['4', '5', '6', 'x'],
    ['1', '2', '3', '-'],
    ['0', '.', '=', '+']
];
let buttons = document.getElementById('buttons');
for (let row = 0; row < calculatorLayout.length; row++) {
    for (let col = 0; col < calculatorLayout.length; col++) {
        let button = createButton(calculatorLayout[row][col]);
        button.style.gridRow = (row + 1).toString();
        button.style.gridColumn = (col + 1).toString();
        buttons.appendChild(button);
    }
}
let calcPrompt = document.getElementById('prompt');
calcPrompt.addEventListener('keydown', (event) => {
    const key = event.key;
    if (key === 'Enter') {
        const result = evaluate(event.target.value);
        let answerbox = document.getElementById('answerbox');
        answerbox.textContent = result.toString();
    }
});
