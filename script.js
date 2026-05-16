


let leftOperand = '';
let rightOperand = '';
let operator = '';

// let result = 0;
// let inputs = [];

function clear() {
    leftOperand = '';
    rightOperand = '';
    operator = '';
    inputs = [];
    display.textContent = '0';
}

function isOperator(textContent) {
    return textContent === '+' || textContent === '-' || textContent === 'X' || textContent === '/';
}

function operate(op, a, b) {
    console.log(`Operate: ${op} ${a} ${b}`);
    switch (op) {
        case '+':
            return a + b;
        case '-':
            return a - b;
        case 'X':
            return a * b;
        case '/':
            if (b === 0) {
                return 'Invalid operation';
            }
            return a / b;
        default:
            return 'Invalid operator';
    }
}

function updateDisplay(e) {
    const textContent = e.target.textContent;
    console.log(`UpdateDisplay: ${textContent}`);

    // clear check
    if (textContent === 'AC') {
        clear();
        return;
    }


    if (textContent === '=') {
        if (operator === '') {
            console.log('No operator specified return');
            return;
        }
        const result = operate(operator, Number(leftOperand), Number(rightOperand));
        console.log(`Result: ${result}`);
        display.textContent = result;
        leftOperand = result;
        rightOperand = '';
        operator = '';
        return;
    }

    // display.textContent = textContent;
    if (textContent === '+' || textContent === '-' || textContent === 'X' || textContent === '/') {
        console.log('Operator set', textContent);
        if (leftOperand !== '' && rightOperand !== '' && operator !== '') {
            const result = operate(operator, Number(leftOperand), Number(rightOperand));
            console.log(`Result in repeated operator: ${result}`);
            leftOperand = result;
            rightOperand = '';
            operator = textContent;
            display.textContent = result;
        } else {
            display.textContent = textContent;
            operator = textContent;
        }
    } else if (operator === '') {
        // leftOperand = leftOperand * 10 + textContent;
        leftOperand += textContent;
        display.textContent = leftOperand;
    }
    else {
        // rightOperand = rightOperand * 10 + textContent;
        rightOperand += textContent;
        display.textContent = rightOperand;
    }
}

// container
// const container = document.createElement('div');
// container.style.width = '808px';
// container.style.height = '1008px';
// container.style.border = '1px solid red';

const display = document.createElement('div');
display.style.width = '406px';
display.style.height = '108px';
display.style.backgroundColor = 'lightgrey';
display.style.color = 'black';
display.style.textAlign = 'right';
display.style.border = '1px solid black';
display.textContent = '0';
display.style.fontSize = '40px';
display.style.fontWeight = 'bold';

// container.appendChild(display);

const grid = document.createElement('div');
grid.style.width = '408px';
grid.style.height = '308px';
grid.style.display = 'flex';
grid.style.flexWrap = 'wrap';

let gridCells = [];
for (let i = 0; i < 16; i++) {
  const cell = document.createElement('div');
  cell.style.width = '100px';
  cell.style.height = '100px';
  cell.style.border = '1px solid black';
  cell.style.display = 'flex';
  cell.style.justifyContent = 'center';
  cell.style.alignItems = 'center';
  cell.style.fontSize = '40px';
  cell.style.fontWeight = 'bold';
  cell.style.color = 'black';
  cell.style.backgroundColor = 'lightgrey';

  // listener
  cell.addEventListener('click', updateDisplay);

  gridCells.push(cell);
  grid.appendChild(cell);
}

gridCells[0].textContent = '7';
gridCells[1].textContent = '8';
gridCells[2].textContent = '9';
gridCells[3].textContent = 'X';

gridCells[4].textContent = '4';
gridCells[5].textContent = '5';
gridCells[6].textContent = '6';
gridCells[7].textContent = '-';

gridCells[8].textContent = '1';
gridCells[9].textContent = '2';
gridCells[10].textContent = '3';
gridCells[11].textContent = '+';

gridCells[12].textContent = 'AC';
gridCells[13].textContent = '0';
gridCells[14].textContent = '=';
gridCells[15].textContent = '/';



// container.appendChild(grid);

// document.body.appendChild(container);
document.body.appendChild(display);
document.body.appendChild(grid);
