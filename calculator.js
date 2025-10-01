// Arithmetic functions
function add(n1, n2) {
  return n1 + n2;
}

function subtract(n1, n2) {
  return n1 - n2;
}

function multiply(n1, n2) {
  return n1 * n2;
}

function divide(n1, n2) {
  if (n2 === 0) {
    return "Error: Division by zero";
  }
  return n1 / n2;
}

// Helper function to get input values
function getInputValues() {
  const number1 = parseFloat(document.getElementById("number1").value) || 0;
  const number2 = parseFloat(document.getElementById("number2").value) || 0;
  return { number1, number2 };
}

// Output result
function displayResult(result) {
  document.getElementById("calculation-result").textContent = result;
}

// Event listeners
document.getElementById("add").addEventListener("click", function () {
  const { number1, number2 } = getInputValues();
  displayResult(add(number1, number2));
});

document.getElementById("subtract").addEventListener("click", function () {
  const { number1, number2 } = getInputValues();
  displayResult(subtract(number1, number2));
});

document.getElementById("multiply").addEventListener("click", function () {
  const { number1, number2 } = getInputValues();
  displayResult(multiply(number1, number2));
});

document.getElementById("divide").addEventListener("click", function () {
  const { number1, number2 } = getInputValues();
  displayResult(divide(number1, number2));
});

