
let hour = 0;
let minute = 0;
let second = 0;

let isRunning = false;
let timer = null;

// Get elements
const hEl = document.getElementById("hours");
const mEl = document.getElementById("minutes");
const sEl = document.getElementById("seconds");

const stb1s = document.getElementById('b1s');
const stb1a = document.getElementById('b1a');
const stb2s = document.getElementById('b2s');
const stb2a = document.getElementById('b2a');
const stb3s = document.getElementById('b3s');
const stb3a = document.getElementById('b3a');

const startbtn = document.getElementById('start');
const pausebtn = document.getElementById('pause');
const resetbtn = document.getElementById('reset');

function playGlow(){
    const box = document.getElementById("timerbox");

    box.style.animation = "none";
    box.offsetHeight;
    box.style.animation = "Glow 500ms 3";
}

// Update UI
function updateDisplay() {
    hEl.textContent = String(hour).padStart(2, '0');
    mEl.textContent = String(minute).padStart(2, '0');
    sEl.textContent = String(second).padStart(2, '0');
}

// Timer logic
function runTimer() {
    if (second > 0) {
        second--;
    } else if (minute > 0) {
        minute--;
        second = 59;
    } else if (hour > 0) {
        hour--;
        minute = 59;
        second = 59;
    } else {
        clearInterval(timer);
        isRunning = false;
        playGlow();
    }

    updateDisplay();
}

// Start button
startbtn.addEventListener('click', () => {
    if (!isRunning && (hour > 0 || minute > 0 || second > 0)) {
        isRunning = true;
        timer = setInterval(runTimer, 1000);
    }
});
// Pause button
pausebtn.addEventListener('click', () => {
    isRunning = false;
    clearInterval(timer);
});

// reset button
resetbtn.addEventListener('click', () => {
    isRunning = false;
    clearInterval(timer);
    hour = 0; minute = 0; second = 0;
    updateDisplay();
});

// Time controls (same as yours)
stb1a.onclick = () => { if(hour < 24) hour++; updateDisplay(); };
stb1s.onclick = () => { if(hour > 0) hour--; updateDisplay(); };

stb2a.onclick = () => { if(minute < 59) minute++; updateDisplay(); };
stb2s.onclick = () => { if(minute > 0) minute--; updateDisplay(); };

stb3a.onclick = () => { if(second < 59) second++; updateDisplay(); };
stb3s.onclick = () => { if(second > 0) second--; updateDisplay(); };

function toggleFullScreen(){
    const btn = document.getElementById("fsbtn");

    if (!document.fullscreenElement){
        document.documentElement.requestFullscreen();
        btn.innerText = "NS";
    } else {
        document.exitFullscreen();
        btn.innerText = "FS";
    }
}
document.addEventListener("fullscreenchange", () => {
    const btn = document.getElementById("fsbtn");
    if (!document.fullscreenElement){
        btn.innerText = "FS";
    }
});

// Initialize display
updateDisplay();
