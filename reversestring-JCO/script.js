document.addEventListener("DOMContentLoaded", function () {
  const input = document.getElementById("textInput");
  const button = document.getElementById("reverseBtn");
  const result = document.getElementById("result");
  const resultContainer = document.getElementById("resultContainer");

  function reverseString(str) {
    return str.split("").reverse().join("");
  }

  function updateUI() {
    const value = input.value.trim();

    // Enable button only if >= 3 characters
    if (value.length >= 3) {
      button.disabled = false;

      const reversed = reverseString(value);
      result.textContent = reversed;
      resultContainer.classList.remove("hidden");
    } else {
      button.disabled = true;
      resultContainer.classList.add("hidden");
    }
  }

  // Live reverse on every keystroke
  input.addEventListener("input", updateUI);

  // Button still works (optional redundancy)
  button.addEventListener("click", function () {
    updateUI();
  });
});