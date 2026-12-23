const result = document.querySelector("#result");
const decreaseButton = document.querySelector("#decrease");
const increaseButton = document.querySelector("#increase");

let value = 0;

function updateResult() {
  result.textContent = value;
  increaseButton.disabled = value === 10;
  decreaseButton.disabled = value === -10;

  result.classList.remove(
    "counter__result--positive",
    "counter__result--negative",
    "counter__result--zero",
  );

  if (value > 0) {
    result.classList.add("counter__result--positive");
  } else if (value < 0) {
    result.classList.add("counter__result--negative");
  } else {
    result.classList.add("counter__result--zero");
  }
}

decreaseButton.addEventListener("click", () => {
  value -= 1;
  updateResult();
});

increaseButton.addEventListener("click", () => {
  value += 1;
  updateResult();
});

updateResult();
