// Breathing
const circle=document.getElementById("circle");
const btext=document.getElementById("btext");
const bstart=document.getElementById("bstart");
const bstop=document.getElementById("bstop");
let bInt=null, inhale=true;

bstart.onclick=()=>{
  if(bInt) return;
  bstart.disabled=true; bstop.disabled=false;
  btext.textContent="Inhale"; circle.style.transform="scale(1.3)";
  bInt=setInterval(()=>{
    inhale=!inhale;
    if(inhale){btext.textContent="Inhale";circle.style.transform="scale(1.3)";}
    else{btext.textContent="Exhale";circle.style.transform="scale(0.8)";}
  },4000); 
};
bstop.onclick=()=>{
  clearInterval(bInt); bInt=null;
  bstart.disabled=false; bstop.disabled=true;
  btext.textContent="Ready"; circle.style.transform="scale(1)";
};


const minutes = document.getElementById('minutes');
const tstart  = document.getElementById('tstart');
const tstop   = document.getElementById('tstop');
const time    = document.getElementById('time');
const countEl = document.getElementById('count');

let timer = null;

// Load saved count
let sessions = parseInt(localStorage.getItem('sessions') || "0");
countEl.textContent = sessions;

// Start timer
tstart.onclick = () => {
  let total = (parseInt(minutes.value) || 1) * 60; // seconds
  tstart.disabled = true;
  tstop.disabled = false;

  timer = setInterval(() => {
    let m = Math.floor(total / 60);
    let s = total % 60;
    time.textContent = `${m}:${s < 10 ? '0' : ''}${s}`;
    total--;

    if (total < 0) {
      clearInterval(timer);
      tstart.disabled = false;
      tstop.disabled = true;
      time.textContent = "00:00";

      
      sessions++;
      localStorage.setItem('sessions', sessions);
      countEl.textContent = sessions;
    }
  }, 1000);
};

// Stop timer
tstop.onclick = () => {
  clearInterval(timer);
  tstart.disabled = false;
  tstop.disabled = true;
  time.textContent = "00:00";
};


// Tracker
const count=document.getElementById("count");
const list=document.getElementById("list");
const clear=document.getElementById("clear");

function load(){let d=JSON.parse(localStorage.getItem("sessions")||"{count:0,items:[]}");count.textContent=d.count;list.innerHTML="";d.items.forEach(x=>{let li=document.createElement("li");li.textContent=x;list.appendChild(li);});return d;}
function save(d){localStorage.setItem("sessions",JSON.stringify(d));}
function finish(){let d=load();d.count++;d.items.push(new Date().toLocaleString());save(d);load();}
clear.onclick=()=>{localStorage.removeItem("sessions");load();};
load();





document.addEventListener('DOMContentLoaded', () => {
  const selectEl = document.getElementById('sound-select');
  const playBtn = document.getElementById('play-sound');
  const player = document.getElementById('player');

  playBtn.addEventListener('click', () => {
    const src = selectEl.value;
    player.src = src;   
    player.play();      
  });
});








   /* ------three dots mobile--------- */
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
      mobileNav.hidden = isOpen; 
      mobileNav.setAttribute("aria-hidden", mobileNav.hidden ? "true" : "false");
    });

    // Close mobile menu when a nav link is clicked 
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
      } catch (e) {  }
    });
  }