let timerDisplay = document.getElementById('timer-display');
let minutesInput = document.getElementById('minutes');
let secondsInput = document.getElementById('seconds');
let startBtn = document.getElementById('start-btn');
let resetBtn = document.getElementById('reset-btn');
let intervalId;
let timeLeft;

startBtn.addEventListener('click', startTimer);
resetBtn.addEventListener('click', resetTimer);

function startTimer() {
    let minutes = parseInt(minutesInput.value) || 0;
    let seconds = parseInt(secondsInput.value) || 0;
    timeLeft = minutes * 60 + seconds;

    intervalId = setInterval(() => {
        let minutesLeft = Math.floor(timeLeft / 60);
        let secondsLeft = timeLeft % 60;

        timerDisplay.textContent = `${padZero(minutesLeft)}:${padZero(secondsLeft)}`;

        if (timeLeft > 0) {
            timeLeft--;
        } else {
            clearInterval(intervalId);
            timerDisplay.textContent = 'Time\'s up!';
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(intervalId);
    timerDisplay.textContent = '00:00';
    minutesInput.value = '';
    secondsInput.value = '';
}

function padZero(num) {
    return num.toString().padStart(2, '0');
}