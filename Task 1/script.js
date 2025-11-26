let display = document.getElementById("display");

// Add characters
function append(num) {
  display.value += num;
}

// Clear
function clearDisplay() {
  display.value = "";
}

// Delete last char
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

/* Keyboard Support */
document.addEventListener("keydown", (e) => {
  const key = e.key;

  if (!isNaN(key) || "+-*/.%".includes(key)) {
    append(key);
  }

  if (key === "Enter") calculate();
  if (key === "Backspace") deleteLast();
  if (key === "Escape") clearDisplay();
});

/* Theme Toggle */
const toggle = document.getElementById("themeToggle");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode"))
    toggle.textContent = "🌞";
  else toggle.textContent = "🌙";
});
