

document.addEventListener("DOMContentLoaded", () => {

  /* -----------three dots mobile----- */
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
      } catch (e) { /* ignore */ }
    });
  }


  /* -------Calculator --------- */
  function calcBMR(gender, w, h, age) {
    if (gender === "male") return 10 * w + 6.25 * h - 5 * age + 5;
    return 10 * w + 6.25 * h - 5 * age - 161;
  }

  const calcForm = document.getElementById("calcForm");
  if (calcForm) {
    calcForm.addEventListener("submit", e => {
      e.preventDefault();
      const age = +document.getElementById("age").value || 0;
      const gender = document.getElementById("gender").value || "female";
      const h = +document.getElementById("height").value || 0;
      const w = +document.getElementById("weight").value || 0;
      const activity = +document.getElementById("activity").value || 1;

      const bmr = Math.round(calcBMR(gender, w, h, age));
      const tdee = Math.round(bmr * activity);

      const carbsG = Math.round((tdee * 0.5) / 4);
      const proteinG = Math.round((tdee * 0.2) / 4);
      const fatG = Math.round((tdee * 0.3) / 9);

      const results = document.getElementById("results");
      if (results) {
        results.innerHTML = `
          <h3>Results</h3>
          <p>BMR: ${bmr} kcal/day</p>
          <p>TDEE: ${tdee} kcal/day</p>
          <p>Carbs: ${carbsG} g</p>
          <p>Protein: ${proteinG} g</p>
          <p>Fat: ${fatG} g</p>
        `;
      }
    });
  }


 /* ------- Contact ----------- */
const contactForm = document.getElementById("contactForm");
const contactMsg = document.getElementById("contactMsg");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const nameEl = document.getElementById("cb_name");
    const emailEl = document.getElementById("cb_email");
    const messageEl = document.getElementById("cb_message");

    const name = (nameEl && nameEl.value || "").trim();
    const email = (emailEl && emailEl.value || "").trim();
    const message = (messageEl && messageEl.value || "").trim();

    if (!name || !/\S+@\S+\.\S+/.test(email) || message.length < 10) {
      if (contactMsg) {
        contactMsg.textContent = "Please fill all fields (message ≥ 10 chars) and enter a valid email.";
        contactMsg.style.color = "red";
      }
      return;
    }

    // Save input data in localStorage
    localStorage.setItem("cb_name", name);
    localStorage.setItem("cb_email", email);
    localStorage.setItem("cb_message", message);

    if (contactMsg) {
      contactMsg.textContent = "Thank you! Your feedback was saved.";
      contactMsg.style.color = "green";
    }
    contactForm.reset();
  });
}


  /* ------ Subscribe --------- */
  
  const newsletterForm = document.getElementById("newsletterForm");
  const subscribeForm = document.getElementById("subscribeForm");
  const subscribeMsg = document.getElementById("subscribeMsg");

  function handleEmailSubscribe(formEl, emailInputId, storageKey, msgEl) {
    formEl.addEventListener("submit", e => {
      e.preventDefault();
      const email = (document.getElementById(emailInputId) && document.getElementById(emailInputId).value || "").trim();
      if (!/\S+@\S+\.\S+/.test(email)) {
        if (msgEl) { msgEl.textContent = "Invalid email"; msgEl.style.color = "red"; }
        else alert("Invalid email");
        return;
      }
      const arr = JSON.parse(localStorage.getItem(storageKey) || "[]");
      arr.push({ email, date: new Date().toISOString() });
      localStorage.setItem(storageKey, JSON.stringify(arr));
      if (msgEl) { msgEl.textContent = "Subscribed successfully!"; msgEl.style.color = "green"; }
      else alert("Subscribed!");
      formEl.reset();
    });
  }

  if (newsletterForm) handleEmailSubscribe(newsletterForm, "newsletterEmail", "greenbite_newsletter", null);
  if (subscribeForm) handleEmailSubscribe(subscribeForm, "sub_email", "greenbite_subscribers", subscribeMsg);


  /* ----FAQ Accordion ----- */
  const faqButtons = document.querySelectorAll(".faq-toggle");
  if (faqButtons.length) {
    faqButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        const panelId = btn.getAttribute("aria-controls");
        const panel = document.getElementById(panelId);
        const open = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!open));
        if (panel) panel.hidden = open;
      });
    });
  }


  
  const heroEl = document.getElementById("hero-text");
  const heroMessages = [
    "Elevate Your Wellness Journey",
    "Indulge in Nature's Finest",
    "Curated Wellness Collection Just for You"
  ];

  if (heroEl) {
    let hi = 0;
    function rotateHeroText() {
      heroEl.textContent = heroMessages[hi];
      hi = (hi + 1) % heroMessages.length;
    }
    rotateHeroText();
    setInterval(rotateHeroText, 4000);
  }

  
  const tips = [
    "Drink water first thing in the morning",
    "Add extra veggies to your meals",
    "Walk after eating",
    "Stretch before bed"
  ];
  const tipEl = document.getElementById("tip-text");
  if (tipEl) {
    tipEl.textContent = tips[new Date().getDate() % tips.length];
  }


  /* ------ Mindful breathing timer ------------ */
  let running = false, mindInterval = null, phase = 0;
  const startBtn = document.getElementById("start");
  const stopBtn = document.getElementById("stop");
  const circle = document.getElementById("circle");
  const sessionCountEl = document.getElementById("sessionCount");

  function updateCount() {
    const v = +localStorage.getItem("mindful") || 0;
    if (sessionCountEl) sessionCountEl.textContent = "Sessions: " + v;
  }

  if (startBtn && circle) {
    startBtn.addEventListener("click", () => {
      if (running) return;
      running = true;
      mindInterval = setInterval(() => {
        



        if (phase === 0) circle.style.transform = "scale(1.3)";
        else if (phase === 2) circle.style.transform = "scale(1)";
        phase = (phase + 1) % 4;
        if (phase === 0) {
          let prev = +localStorage.getItem("mindful") || 0;
          localStorage.setItem("mindful", prev + 1);
          updateCount();
        }
      }, 4000);
    });
  }
  if (stopBtn) {
    stopBtn.addEventListener("click", () => {
      running = false;
      clearInterval(mindInterval);
      mindInterval = null;
    });
  }
  updateCount();


  /* ---------- Recipes and  search ----------- */
  const recipes = [
    { title: "Avocado Toast", category: "breakfast", desc: "Simple toast with avocado" },
    { title: "Quinoa Salad", category: "lunch", desc: "Protein-packed salad" },
    { title: "Veg Stir Fry", category: "dinner", desc: "Quick veggie stir fry" }
  ];

  function renderRecipes(list) {
    const grid = document.getElementById("grid");
    if (!grid) return;
    grid.innerHTML = "";
    list.forEach(r => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `<h3>${r.title}</h3><p>${r.desc}</p>`;
      grid.appendChild(card);
    });
  }

  renderRecipes(recipes);

  const searchEl = document.getElementById("search");
  const categoryEl = document.getElementById("category");
  if (searchEl) {
    searchEl.addEventListener("input", e => {
      const q = e.target.value.toLowerCase();
      const cat = categoryEl ? categoryEl.value : "";
      renderRecipes(recipes.filter(r =>
        r.title.toLowerCase().includes(q) && (cat ? r.category === cat : true)
      ));
    });
  }
  if (categoryEl) {
    categoryEl.addEventListener("change", () => {
      if (searchEl) searchEl.dispatchEvent(new Event("input"));
      else renderRecipes(recipes.filter(r => (categoryEl.value ? r.category === categoryEl.value : true)));
    });
  }


  /* ---------- Workout generator and timer ------- */
  const exercises = [
    { name: "Push-ups", body: "upper", equipment: "none", duration: 30 },
    { name: "Squats", body: "lower", equipment: "none", duration: 40 },
    { name: "Plank", body: "full", equipment: "none", duration: 60 },
    { name: "Dumbbell Rows", body: "upper", equipment: "dumbbell", duration: 30 },
    { name: "Lunges", body: "lower", equipment: "none", duration: 40 },
    { name: "Jumping Jacks", body: "full", equipment: "none", duration: 30 }
  ];

  function pickExercises(body, equip) {
    return exercises.filter(e =>
      (body ? e.body === body : true) && (equip ? e.equipment === equip : true)
    );
  }

  const generateBtn = document.getElementById("generate");
  if (generateBtn) {
    generateBtn.addEventListener("click", () => {
      const body = document.getElementById("bodyPart") ? document.getElementById("bodyPart").value : "";
      const equip = document.getElementById("equipment") ? document.getElementById("equipment").value : "";
      const list = pickExercises(body, equip);
      const out = list.slice(0, 4);
      const workoutDiv = document.getElementById("workoutList");
      if (!workoutDiv) return;
      workoutDiv.innerHTML = "";
      out.forEach(ex => {
        const card = document.createElement("div");
        card.className = "card";
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = "Start";
        btn.addEventListener("click", () => startTimer(ex.name, ex.duration));
        card.innerHTML = `<b>${ex.name}</b> - ${ex.duration}s `;
        card.appendChild(btn);
        workoutDiv.appendChild(card);
      });
    });
  }

  function startTimer(name, sec) {
    const t = document.getElementById("timer");
    if (!t) return;
    let s = sec;
    t.innerHTML = `<div class="card"><h3>${name}</h3><p id="count">${s}</p></div>`;
    const intervalId = setInterval(() => {
      s--;
      const countEl = document.getElementById("count");
      if (countEl) countEl.textContent = s;
      if (s <= 0) {
        clearInterval(intervalId);
        alert(name + " done!");
      }
    }, 1000);
  }


/* ------- FAQ ----------- */
const singleQuestion = document.querySelector(".question");
if (singleQuestion) {
  singleQuestion.addEventListener("click", () => {
    const ans = document.querySelector(".answer");
    if (!ans) return;
    ans.style.display = ans.style.display === "none" || getComputedStyle(ans).display === "none" ? "block" : "none";
  });
}






  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
      .then(() => console.log('Service Worker registered.'))
      .catch(err => console.log('SW registration failed', err));
  }

}); 
