const answerbox = document.getElementById('answerbox');
const calcPrompt = document.getElementById('prompt') as HTMLInputElement;

async function evalPrompt() {
    let expression = calcPrompt.value;
    expression = expression.replaceAll('x', '*');
    expression = expression.replaceAll('÷', '/');
    expression = expression.replaceAll('^', '**');

    try {
        return eval(expression) || '';
    } catch (error) {
        return error;
    }
}

function showResult(result: number | Error) {
    if (result instanceof Error) {
        answerbox.classList.add('error');
    } else {
        answerbox.classList.remove('error');
    }

    answerbox.textContent = result.toString();
}

function createButton(buttonText: string): HTMLButtonElement {
    let button = document.createElement('button');
    button.textContent = buttonText;
    button.classList.add('calcButton');

    if (buttonText == '=') {
        button.addEventListener('click', () => {
            evalPrompt().then((result) => showResult(result));
            calcPrompt.focus();
        });
        return button;
    }

    button.addEventListener('click', (event: MouseEvent) => {
        const buttonText = (event.target as HTMLElement).textContent;
        calcPrompt.value += buttonText;
        evalPrompt().then((result) => {
            if (!(result instanceof Error)) {
                showResult(result);
            }
        });

        calcPrompt.focus();
    });

    return button;
}

let buttons = document.getElementById('buttons');
const calculatorLayout = [
    ['7', '8', '9', '÷'],
    ['4', '5', '6', 'x'],
    ['1', '2', '3', '-'],
    ['0', '.', '=', '+'],
];

for (let row = 0; row < calculatorLayout.length; row++) {
    for (let col = 0; col < calculatorLayout.length; col++) {
        let button = createButton(calculatorLayout[row][col]);
        button.style.gridRow = (row + 1).toString();
        button.style.gridColumn = (col + 1).toString();
        buttons.appendChild(button);
    }
}

calcPrompt.addEventListener('keydown', (event: KeyboardEvent) => {
    const key = event.key;

    if (key === 'Backspace') {
        return;
    }

    if (!'1234567890/*!<>=^()%+-'.includes(key)) {
        event.preventDefault();
    }
});

calcPrompt.addEventListener('keyup', (event: KeyboardEvent) => {
    const key = event.key;
    evalPrompt().then((result) => {
        if (key === 'Enter') {
            showResult(result);
        } else if (!(result instanceof Error)) {
            showResult(result);
        }
    });
});
