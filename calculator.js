// store past calculations in an array
const history = [];

// helper function to save calculation to history
function save(num1, num2, operator, result) {
  history.push({ num1, num2, operator, result });
}

// function to perform calculation
function add(num1, num2) {
  const result = num1 + num2;
  save(num1, num2, 'add', result);
  return result;
}

function subtract(num1, num2) {
  const result = num1 - num2;
  save(num1, num2, 'subtract', result);
  return result;
}

function multiply(num1, num2) {
  const result = num1 * num2;
  save(num1, num2, 'multiply', result);
  return result;
}

function divide(num1, num2) {
  if (num2 === 0) {
    return 'Cannot divide by zero';
  }
  const result = num1 / num2;
  save(num1, num2, 'divide', result);
  return result;
}
// function to get calculation history
function showHistory() {
    if (history.length === 0) {
        console.log('No calculations yet.');
    }
    history.forEach((entry, index) => {
        console.log(`${index + 1}: ${entry.num1} ${entry.operator} ${entry.num2} = ${entry.result}`);
    });
}

console.log(add(5, 3)); // 8
console.log(subtract(10, 4)); // 6
console.log(multiply(2, 3)); // 6
console.log(divide(20, 5)); // 4
console.log(divide(10, 0)); // Error: Cannot divide by zero
console.log(add(7, 2)); // 9
console.log(subtract(15, 5)); // 10
console.log(multiply(4, 5)); // 20

console.log(showHistory()) // shows all past calculations in the history array ;