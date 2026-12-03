// Calculator Logic - Using parseFloat() + switch, NO eval()

const displayEl = document.getElementById("display");
const historyEl = document.getElementById("history");
const buttons = document.querySelectorAll(".btn");

let currentInput = "0";   // Current number user is typing
let previousInput = "";    // Previous number stored
let operator = null;       // Current operator (+, -, *, /, %)
let shouldResetDisplay = false;

function updateDisplay() {
  displayEl.textContent = currentInput;
  if (operator && previousInput !== "") {
    historyEl.textContent = `${previousInput} ${getOperatorSymbol(operator)}`;
  } else {
    historyEl.textContent = "";
  }
}

function getOperatorSymbol(op) {
  switch (op) {
    case "+": return "+";
    case "-": return "−";
    case "*": return "×";
    case "/": return "÷";
    case "%": return "%";
    default: return op;
  }
}

function calculate(first, second, op) {
  const num1 = parseFloat(first);
  const num2 = parseFloat(second);
  let result = 0;

  // Switch statement for operations
  switch (op) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "*":
      result = num1 * num2;
      break;
    case "/":
      // Prevent Division by Zero
      if (num2 === 0) {
        return "Error: Cannot divide by zero";
      }
      result = num1 / num2;
      break;
    case "%":
      result = num1 % num2;
      break;
    default:
      result = num2;
  }
  return result;
}

function handleNumber(value) {
  if (shouldResetDisplay) {
    currentInput = "";
    shouldResetDisplay = false;
  }
  // Prevent multiple decimal points
  if (value === "." && currentInput.includes(".")) return;

  if (currentInput === "0" && value !== ".") {
    currentInput = value;
  } else {
    // Limit length
    if (currentInput.length < 12) currentInput += value;
  }
  updateDisplay();
}

function handleOperator(nextOperator) {
  // Operator Chaining: 9 + 3 + 2 without pressing =
  if (operator !== null && previousInput !== "" && !shouldResetDisplay) {
    const result = calculate(previousInput, currentInput, operator);
    if (typeof result === "string") {
      currentInput = result;
      previousInput = "";
      operator = null;
      updateDisplay();
      return;
    }
    currentInput = String(result);
    previousInput = currentInput;
  } else {
    previousInput = currentInput;
  }
  operator = nextOperator;
  shouldResetDisplay = true;
  updateDisplay();
}

function handleEquals() {
  if (operator === null || previousInput === "") return;

  const result = calculate(previousInput, currentInput, operator);

  if (typeof result === "string") {
    // Division by zero error
    currentInput = "Error";
    historyEl.textContent = result;
    displayEl.textContent = "Error";
    // Reset after 2 sec
    setTimeout(() => {
      currentInput = "0";
      previousInput = "";
      operator = null;
      updateDisplay();
    }, 2000);
    return;
  }

  historyEl.textContent = `${previousInput} ${getOperatorSymbol(operator)} ${currentInput} =`;
  // Round to avoid long decimals like 0.30000000004
  currentInput = String(Math.round(result * 100000000) / 100000000);
  previousInput = "";
  operator = null;
  shouldResetDisplay = true;
  displayEl.textContent = currentInput;
}

function handleClear() {
  currentInput = "0";
  previousInput = "";
  operator = null;
  shouldResetDisplay = false;
  updateDisplay();
}

function handleDelete() {
  if (shouldResetDisplay) return;
  if (currentInput.length > 1) {
    currentInput = currentInput.slice(0, -1);
  } else {
    currentInput = "0";
  }
  updateDisplay();
}

// Event Listeners on ALL buttons - NO inline onclick
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;
    const value = button.dataset.value;

    switch (action) {
      case "number":
        handleNumber(value);
        break;
      case "operator":
        handleOperator(value);
        break;
      case "equals":
        handleEquals();
        break;
      case "clear":
        handleClear();
        break;
      case "delete":
        handleDelete();
        break;
    }
  });
});

// Keyboard Support (Bonus)
document.addEventListener("keydown", (e) => {
  if (e.key >= "0" && e.key <= "9" || e.key === ".") handleNumber(e.key);
  if (e.key === "+" || e.key === "-" || e.key === "*" || e.key === "/" || e.key === "%") handleOperator(e.key);
  if (e.key === "Enter" || e.key === "=") handleEquals();
  if (e.key === "Backspace") handleDelete();
  if (e.key === "Escape") handleClear();
});

updateDisplay();