// Input Validation - Non-numeric reject
function validateInput() {
  const input = document.getElementById("tempInput");
  const error = document.getElementById("errorMsg");
  const value = input.value.trim();

  // Allow numbers, minus, decimal only
  if (value === "") {
    error.innerText = "";
    input.classList.remove("error-border");
    return false;
  }

  if (isNaN(value)) {
    error.innerText = "⚠️ Please enter a valid number only!";
    input.classList.add("error-border");
    return false;
  }

  error.innerText = "";
  input.classList.remove("error-border");
  return true;
}

function convertTemp() {
  const inputEl = document.getElementById("tempInput");
  const valueStr = inputEl.value.trim();

  // 1. Empty Check
  if (valueStr === "") {
    document.getElementById("errorMsg").innerText = "⚠️ Please enter a temperature value!";
    return;
  }

  // 2. Numeric Check
  if (!validateInput()) return;

  const temp = parseFloat(valueStr);
  const fromUnit = document.querySelector('input[name="fromUnit"]:checked').value;
  const toUnit = document.getElementById("toUnit").value;

  // 3. Absolute Zero Check - Edge Case Handling
  let isBelowAbsoluteZero = false;
  let absoluteZeroMsg = "";

  if (fromUnit === "celsius" && temp < -273.15) {
    isBelowAbsoluteZero = true;
    absoluteZeroMsg = "Temperature cannot be below Absolute Zero (-273.15°C)!";
  }
  if (fromUnit === "fahrenheit" && temp < -459.67) {
    isBelowAbsoluteZero = true;
    absoluteZeroMsg = "Temperature cannot be below Absolute Zero (-459.67°F)!";
  }
  if (fromUnit === "kelvin" && temp < 0) {
    isBelowAbsoluteZero = true;
    absoluteZeroMsg = "Temperature cannot be below Absolute Zero (0 K)!";
  }

  if (isBelowAbsoluteZero) {
    alert("❌ " + absoluteZeroMsg);
    document.getElementById("errorMsg").innerText = "❌ " + absoluteZeroMsg;
    return;
  }

  // 4. Convert to Celsius first (base)
  let celsius, fahrenheit, kelvin;

  if (fromUnit === "celsius") {
    celsius = temp;
    fahrenheit = (temp * 9/5) + 32;
    kelvin = temp + 273.15;
  } else if (fromUnit === "fahrenheit") {
    celsius = (temp - 32) * 5/9;
    fahrenheit = temp;
    kelvin = celsius + 273.15;
  } else if (fromUnit === "kelvin") {
    kelvin = temp;
    celsius = temp - 273.15;
    fahrenheit = (celsius * 9/5) + 32;
  }

  // 5. Show Result
  const resultBox = document.getElementById("resultBox");
  const mainResult = document.getElementById("mainResult");
  const allResults = document.getElementById("allResults");
  const formulaUsed = document.getElementById("formulaUsed");

  resultBox.style.display = "block";

  if (toUnit === "all") {
    mainResult.innerText = `${temp}° ${fromUnit.toUpperCase()} =`;
    allResults.innerHTML = `
      <div class="all-card"><span>Celsius</span><b>${celsius.toFixed(2)} °C</b></div>
      <div class="all-card"><span>Fahrenheit</span><b>${fahrenheit.toFixed(2)} °F</b></div>
      <div class="all-card"><span>Kelvin</span><b>${kelvin.toFixed(2)} K</b></div>
    `;
    formulaUsed.innerText = "Showing all units simultaneously";
  } else {
    let resultValue = 0, unitLabel = "", formula = "";
    if (toUnit === "celsius") { resultValue = celsius; unitLabel = "°C"; formula = "Formula: (F - 32) × 5/9  OR  K - 273.15"; }
    if (toUnit === "fahrenheit") { resultValue = fahrenheit; unitLabel = "°F"; formula = "Formula: (C × 9/5) + 32"; }
    if (toUnit === "kelvin") { resultValue = kelvin; unitLabel = "K"; formula = "Formula: C + 273.15"; }

    mainResult.innerText = `${resultValue.toFixed(2)} ${unitLabel}`;
    allResults.innerHTML = "";
    formulaUsed.innerText = formula;
  }

  // Scroll to result
  resultBox.scrollIntoView({ behavior: 'smooth' });
}

function resetAll() {
  document.getElementById("tempInput").value = "";
  document.getElementById("errorMsg").innerText = "";
  document.getElementById("resultBox").style.display = "none";
  document.getElementById("toUnit").value = "all";
}

// Enter key se convert
document.getElementById("tempInput").addEventListener("keypress", function(e) {
  if (e.key === "Enter") convertTemp();
});