
const WORKOUTS = {
  full: {
    none: ["Jumping Jacks", "Push-ups", "Squats", "Mountain Climbers", "Burpees"],
    dumbbells: ["Dumbbell Squats", "Dumbbell Rows", "Dumbbell Lunges", "Overhead Press"],
    resistance: ["Band Squats", "Band Rows", "Band Chest Press", "Band Good Mornings"]
  },
  arms: {
    none: ["Push-ups", "Tricep Dips", "Arm Circles"],
    dumbbells: ["Bicep Curls", "Tricep Kickbacks", "Lateral Raises"],
    resistance: ["Band Bicep Curls", "Band Tricep Press"]
  },
  legs: {
    none: ["Bodyweight Squats", "Lunges", "Glute Bridges"],
    dumbbells: ["Goblet Squats", "Dumbbell Lunges", "Romanian Deadlifts"],
    resistance: ["Band Side Steps", "Band Squats"]
  },
  core: {
    none: ["Plank", "Crunches", "Leg Raises"],
    dumbbells: ["Russian Twists (weight)", "Weighted Sit-ups"],
    resistance: ["Band Pallof Press", "Standing Band Rotation"]
  }
};

// DOM refs
const bodyPartEl = document.getElementById('bodyPart');
const equipmentEl = document.getElementById('equipment');
const generateBtn = document.getElementById('generateBtn');

const planEl = document.getElementById('plan');
const listEl = document.getElementById('list');
const currentEl = document.getElementById('current');
const timerEl = document.getElementById('timer');
const startBtn = document.getElementById('startBtn');
const nextBtn = document.getElementById('nextBtn');
const stopBtn = document.getElementById('stopBtn');

let currentPlan = [];   
let currentIndex = 0;
let timer = null;
let timeLeft = 30;      

function pickRandom(arr, n = 3) {
  const copy = arr.slice();
  const out = [];
  while (out.length < Math.min(n, copy.length)) {
    const i = Math.floor(Math.random() * copy.length);
    out.push(copy.splice(i, 1)[0]);
  }
  return out;
}


function showPlan(plan) {
  listEl.innerHTML = '';
  plan.forEach((ex, i) => {
    const d = document.createElement('div');
    d.className = 'exercise-item';
    d.innerHTML = `<span>${i+1}. ${ex}</span><span class="small">30s</span>`;
    listEl.appendChild(d);
  });
  planEl.classList.remove('hidden');
 
  currentIndex = 0;
  updateCurrent();
  resetTimerDisplay();
}

function updateCurrent() {
  if (currentPlan.length === 0) {
    currentEl.textContent = '—';
  } else {
    currentEl.textContent = `${currentIndex+1}. ${currentPlan[currentIndex]}`;
  }
}


function resetTimerDisplay() {
  timeLeft = 30;
  timerEl.textContent = formatTime(timeLeft);
}

function formatTime(sec) {
  const m = Math.floor(sec / 60).toString().padStart(2, '0');
  const s = Math.floor(sec % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function startTimer() {
  if (currentPlan.length === 0) return;
  
  generateBtn.disabled = true;
  startBtn.disabled = true;
  nextBtn.disabled = false;
  stopBtn.disabled = false;

  if (timer) return; 

  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = formatTime(timeLeft);
    if (timeLeft <= 0) {
      beep.play().catch(()=>{}); 
      clearInterval(timer);
      timer = null;
      
      setTimeout(() => {
        if (currentIndex < currentPlan.length - 1) {
          currentIndex++;
          updateCurrent();
          resetTimerDisplay();
          startTimer();
        } else {
          
          finishPlan();
        }
      }, 800);
    }
  }, 1000);
}

function stopTimer() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
  generateBtn.disabled = false;
  startBtn.disabled = false;
  nextBtn.disabled = true;
  stopBtn.disabled = true;
}

function nextExercise() {
  stopTimer();
  if (currentIndex < currentPlan.length - 1) {
    currentIndex++;
    updateCurrent();
    resetTimerDisplay();
    startTimer();
  } else {
    finishPlan();
  }
}

function finishPlan() {
  stopTimer();
  currentEl.textContent = 'Finished';
  timerEl.textContent = '00:00';
  generateBtn.disabled = false;
  startBtn.disabled = false;
  nextBtn.disabled = true;
  stopBtn.disabled = true;
}


generateBtn.addEventListener('click', () => {
  const b = bodyPartEl.value;
  const e = equipmentEl.value;
  const pool = (WORKOUTS[b] && WORKOUTS[b][e]) || WORKOUTS[b].none;
  currentPlan = pickRandom(pool, 4); 
  showPlan(currentPlan);
});


startBtn.addEventListener('click', () => {
  if (!currentPlan.length) return;
  startTimer();
});
nextBtn.addEventListener('click', nextExercise);
stopBtn.addEventListener('click', () => {
  stopTimer();
  resetTimerDisplay();
});


planEl.classList.add('hidden');
nextBtn.disabled = true;
stopBtn.disabled = true;
startBtn.disabled = false;



/* -three dots mobile- */
  const navToggle = document.getElementById("navToggle");
  const mobileNav = document.getElementById("mobileNav");
  const navList = document.getElementById("navList");
  const navLinks = document.querySelectorAll(".nav-link");

  if (navToggle && mobileNav) {
    
    navToggle.setAttribute("aria-expanded", "false");
    mobileNav.hidden = mobileNav.hidden === undefined ? true : mobileNav.hidden;
    mobileNav.setAttribute("aria-hidden", mobileNav.hidden ? "true" : "false");

    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      mobileNav.hidden = isOpen; // toggle: if open -> hide, if closed -> show
      mobileNav.setAttribute("aria-hidden", mobileNav.hidden ? "true" : "false");
    });

    
    navLinks.forEach(a => a.addEventListener("click", () => {
      if (window.matchMedia("(max-width: 768px)").matches) {
        navToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
        mobileNav.setAttribute("aria-hidden", "true");
      }
    }));
  }

  
  if (navLinks.length) {
    const current = location.pathname.split("/").pop() || "index.html";
    navLinks.forEach(a => {
      try {
        if (a.getAttribute("href") === current) a.classList.add("active");
      } catch (e) { /* ignore */ }
    });
  }
