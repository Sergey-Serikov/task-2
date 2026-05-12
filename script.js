const resultElement = document.getElementById('result');
const plusButton = document.getElementById('plusBtn');
const minusButton = document.getElementById('minusBtn');
const messageElement = document.getElementById('message');

let counter = 0;

function updateResultColor() {
  resultElement.classList.remove('result-positive', 'result-negative', 'result-zero');

  if (counter > 0) {
    resultElement.classList.add('result-positive');
  } else if (counter < 0) {
    resultElement.classList.add('result-negative');
  } else {
    resultElement.classList.add('result-zero');
  }
}

function updateButtonsState() {
  plusButton.disabled = counter === 10;
  minusButton.disabled = counter === -10;
}

function updateExtremeMessage() {
  if (counter === 10 || counter === -10) {
    messageElement.textContent = 'Вы достигли экстремального значения';
    messageElement.classList.add('message-active');
  } else {
    messageElement.textContent = '';
    messageElement.classList.remove('message-active');
  }
}

function renderCounter() {
  resultElement.textContent = counter;
  updateResultColor();
  updateButtonsState();
  updateExtremeMessage();
}

plusButton.addEventListener('click', () => {
  if (counter < 10) {
    counter += 1;
    renderCounter();
  }
});

minusButton.addEventListener('click', () => {
  if (counter > -10) {
    counter -= 1;
    renderCounter();
  }
});

renderCounter();
