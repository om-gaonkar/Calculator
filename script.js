const displayText = document.getElementById("displayOutput");

function viewInput(input) {
  displayText.value += input;
}

function calculate() {
  try {
    displayText.value = eval(displayText.value);
  } catch (error) {
    displayText.value = "Error";
  }
}

function clearDisplay() {
  displayText.value = "";
}
