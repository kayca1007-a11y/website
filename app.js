const button = document.querySelector("#action-btn");
const statusText = document.querySelector("#status");

let toggled = false;

button.addEventListener("click", () => {
  toggled = !toggled;
  statusText.textContent = toggled
    ? "JavaScript updated this text at " + new Date().toLocaleTimeString()
    : "Click the button to test JavaScript.";
});