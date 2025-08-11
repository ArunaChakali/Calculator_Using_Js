const display = document.getElementById("display");

let currentInput = "";
let operator = "";
let firstValue = "";
let shouldResetScreen = false;

function updateDisplay(value) {
  display.textContent = value;
}

document.querySelectorAll("[data-num]").forEach(btn => {
  btn.addEventListener("click", () => {
    if (shouldResetScreen) {
      currentInput = "";
      shouldResetScreen = false;
    }
    if (btn.dataset.num === "." && currentInput.includes(".")) return;
    currentInput += btn.dataset.num;
    updateDisplay(currentInput);
  });
});

document.querySelectorAll("[data-op]").forEach(btn => {
  btn.addEventListener("click", () => {
    if (currentInput === "") return;
    if (firstValue !== "") {
      currentInput = calculate(firstValue, currentInput, operator).toString();
      updateDisplay(currentInput);
    }
    operator = btn.dataset.op;
    firstValue = currentInput;
    shouldResetScreen = true;
  });
});

document.getElementById("equals").addEventListener("click", () => {
  if (firstValue === "" || currentInput === "" || operator === "") return;
  const result = calculate(firstValue, currentInput, operator);
  updateDisplay(result);
  currentInput = result.toString();
  firstValue = "";
  operator = "";
});

document.getElementById("clear").addEventListener("click", () => {
  currentInput = "";
  firstValue = "";
  operator = "";
  updateDisplay("0");
});

document.getElementById("plusminus").addEventListener("click", () => {
  if (currentInput === "") return;
  currentInput = (parseFloat(currentInput) * -1).toString();
  updateDisplay(currentInput);
});

document.getElementById("percent").addEventListener("click", () => {
  if (currentInput === "") return;
  currentInput = (parseFloat(currentInput) / 100).toString();
  updateDisplay(currentInput);
});

function calculate(a, b, op) {
  a = parseFloat(a);
  b = parseFloat(b);
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b !== 0 ? a / b : "Error";
    default: return b;
  }
}
