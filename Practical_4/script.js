function calculate(op) {
  const a = parseFloat(document.getElementById("num1").value);
  const b = parseFloat(document.getElementById("num2").value);
  const result = document.getElementById("result");

  if (isNaN(a) || isNaN(b)) {
    result.innerText = "Result: Please enter both numbers";
    return;
  }

  let answer;
  if (op === "+") answer = a + b;
  else if (op === "-") answer = a - b;
  else if (op === "*") answer = a * b;
  else if (op === "/") {
    if (b === 0) {
      result.innerText = "Result: Cannot divide by zero";
      return;
    }
    answer = a / b;
  }

  result.innerText = "Result: " + answer;
}