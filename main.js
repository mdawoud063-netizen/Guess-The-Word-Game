//! Setting Game Name
let gameName = "Guess The Word";
document.title = gameName;
document.querySelector("h1").innerHTML = gameName;
document.querySelector("footer").innerHTML = `${gameName} Created By ZM Group`;

//? Setting Game Options
let numberOfTries = 7;
let numOfLetters = 6;
let currentTry = 1;
let numOfHints = 2;

//? The Game Words
let guessWord = "";
let words = [
  "Create",
  "Update",
  "Delete",
  "Mainly",
  "Master",
  "Branch",
  "Elzero",
  "School",
];

//* Generating Random Words
guessWord = words[Math.floor(Math.random() * words.length)].toLowerCase();

let messageArea = document.querySelector(".message");

//* Manage Hints
document.querySelector(".hint span").innerHTML = numOfHints;

//* Hints Button
const hintBtn = document.querySelector(".hint");
hintBtn.addEventListener("click", getHints);

//* Generate Inputs
function generateInputs() {
  const getInputs = document.querySelector(".inputs");

  for (let i = 1; i <= numberOfTries; i++) {
    let createDiv = document.createElement("div");
    createDiv.classList.add(`try-${i}`);
    createDiv.innerHTML = `<span>Try ${i}</span>`;

    if (i !== 1) createDiv.classList.add("disabled-inputs");

    for (let j = 1; j <= numOfLetters; j++) {
      const createInput = document.createElement("input");
      createInput.type = "text";
      createInput.id = `guess-${i}-letter-${j}`;
      createInput.setAttribute("maxlength", "1");
      createDiv.appendChild(createInput);
    }

    getInputs.appendChild(createDiv);
  }
  //* Focus On First Input In Try Element
  getInputs.children[0].children[1].focus();

  //* Disable All Inputs Except First One
  const inputsDisabled = document.querySelectorAll(".disabled-inputs input");
  inputsDisabled.forEach((input) => {
    input.disabled = true;
  });

  const inputs = document.querySelectorAll("input");

  inputs.forEach((i, index) => {
    i.addEventListener("input", function () {
      this.value = this.value.toUpperCase();

      const nextInput = inputs[index + 1];

      if (nextInput) {
        nextInput.focus();
      }
    });

    i.addEventListener("keydown", function (e) {
      const currentIndex = Array.from(inputs).indexOf(e.target);
      if (e.key === "ArrowRight") {
        const nextInput = currentIndex + 1;
        if (nextInput < inputs.length) {
          inputs[nextInput].focus();
        }
      }
      if (e.key === "ArrowLeft") {
        const preInput = currentIndex - 1;
        if (preInput >= 0) {
          inputs[preInput].focus();
        }
      }
    });
  });
}

const guessButton = document.querySelector(".check");
guessButton.addEventListener("click", handleGuesses);

console.log(guessWord);

function handleGuesses() {
  let successGuess = true;

  for (let i = 1; i <= numOfLetters; i++) {
    const inputField = document.querySelector(
      `#guess-${currentTry}-letter-${i}`,
    );
    const letter = inputField.value.toLowerCase();
    const actualLetter = guessWord[i - 1];

    if (letter === actualLetter) {
      //* Letter is correct and in place
      inputField.classList.add("yes-in-place");
    } else if (guessWord.includes(letter) && letter !== "") {
      //* Letter is correct but not in place
      inputField.classList.add("no-in-place");
      successGuess = false;
    } else {
      //* Letter is Incorrect and Not in Place
      inputField.classList.add("not");
      successGuess = false;
    }
  }

  //* Check if User won or lost
  if (successGuess) {
    messageArea.innerHTML = `Congrilations!! You won! The Word is <span>${guessWord}</span>`;

    if (numOfHints === 2) {
      messageArea.innerHTML += `<p>You didn't see Any Hints</p>`;
    }

    //* Add Disabled Class to All Divs
    let allTies = document.querySelectorAll(".inputs > div");
    allTies.forEach((tDiv) => tDiv.classList.add("disabled-inputs"));

    //* Disable Guess & Hint Button
    guessButton.disabled = true;
    hintBtn.disabled = true;
  } else {
    document
      .querySelector(`.try-${currentTry}`)
      .classList.add("disabled-inputs");

    const currentTryInputs = document.querySelectorAll(
      `.try-${currentTry} input`,
    );
    currentTryInputs.forEach((tInput) => (tInput.disabled = true));
    currentTry++;

    let el = document.querySelector(`.try-${currentTry}`);

    if (el) {
      el.classList.remove("disabled-inputs");

      const nextTryInputs = document.querySelectorAll(
        `.try-${currentTry} input`,
      );
      nextTryInputs.forEach((input) => (input.disabled = false));

      el.children[1].focus();
    } else {
      //* Disable Guess Button
      guessButton.disabled = true;
      hintBtn.disabled = true;

      messageArea.innerHTML = `GAME OVER! You have lost The word is <span>${guessWord}</span>`;
    }
  }
}

//? Hints Function
function getHints() {
  if (numOfHints > 0) {
    numOfHints--;
    document.querySelector(".hint span").innerHTML = numOfHints;
  }
  if (numOfHints === 0) {
    hintBtn.disabled = true;
  }

  //* Get Enabled Inputs
  const enabledInputs = document.querySelectorAll("input:not([disabled])");
  const emptyEnInputs = Array.from(enabledInputs).filter((i) => i.value === "");

  if (emptyEnInputs.length > 0) {
    const randomIndex = Math.floor(Math.random() * emptyEnInputs.length);
    const randomInput = emptyEnInputs[randomIndex];
    const indexToFill = Array.from(enabledInputs).indexOf(randomInput);

    if (indexToFill !== -1) {
      randomInput.value = guessWord[indexToFill].toUpperCase();
    }
  }
}

function handleBackspace(event) {
  if (event.key === "Backspace") {
    const inputs = document.querySelectorAll("input:not([disabled])");
    const currentIndex = Array.from(inputs).indexOf(document.activeElement);

    if (currentIndex > 0) {
      const currentInput = inputs[currentIndex];
      const previousInput = inputs[currentIndex - 1];

      currentInput.value = "";
      previousInput.value = "";
      previousInput.focus();
    }
  }
}

document.addEventListener("keydown", handleBackspace);

//? When The Page Reload
window.onload = function () {
  generateInputs();
};
