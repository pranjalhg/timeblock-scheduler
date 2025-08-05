const urlParams = new URLSearchParams(window.location.search);
const presetMinutes = urlParams.get('presetMinutes');
const minutesSelect = document.getElementById('minutes');

let timer = null;
let timeLeft = 0;
let initialTime = 0;  // Track initial preset or selected time in seconds

function updateDisplay() {
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    document.getElementById("timerDisplay").textContent =
        `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function startTimer() {
    if (timer !== null) return;

    if (timeLeft <= 0) {
        const mins = parseInt(minutesSelect.value);
        if (isNaN(mins) || mins <= 0) {
            alert("Please select a valid duration.");
            return;
        }
        timeLeft = mins * 60;
        initialTime = timeLeft;  // Save initial time for reset
        updateDisplay();
    }

    timer = setInterval(() => {
        if (timeLeft <= 0) {
            clearInterval(timer);
            timer = null;
            alert("✅ Time's up! Take a break or proceed.");
        } else {
            timeLeft--;
            updateDisplay();
        }
    }, 1000);
}

function pauseTimer() {
    if (timer !== null) {
        clearInterval(timer);
        timer = null;
    }
}

function resetTimer() {
    if (timer !== null) {
        clearInterval(timer);
        timer = null;
    }
    timeLeft = initialTime;  // Reset to initial preset or selection
    updateDisplay();
}

// On page load
document.addEventListener('DOMContentLoaded', () => {
    if (presetMinutes) {
        minutesSelect.value = presetMinutes;
        minutesSelect.disabled = true;
        initialTime = parseInt(presetMinutes) * 60;
        timeLeft = initialTime;
        updateDisplay();
    }

    document.getElementById('startBtn').addEventListener('click', startTimer);
    document.getElementById('pauseBtn').addEventListener('click', pauseTimer);
    document.getElementById('resetBtn').addEventListener('click', resetTimer);
});
