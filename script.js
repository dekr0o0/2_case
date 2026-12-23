const result = document.querySelector("#result");
const decreaseButton = document.querySelector("#decrease");
const increaseButton = document.querySelector("#increase");

let value = 0;

decreaseButton.addEventListener("click", () => {
  value -= 1;
  result.textContent = value;
});

increaseButton.addEventListener("click", () => {
  value += 1;
  result.textContent = value;
});
