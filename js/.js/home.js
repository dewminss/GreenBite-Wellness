const quotes = [
  "Move 20 minutes every day",
  "Eat more whole foods",
  "Sleep 7–8 hours"
];

let i = 0;
const hero = document.getElementById("hero-text");

setInterval(() => {
  hero.textContent = quotes[i];
  i = (i + 1) % quotes.length;
}, 4000);

const tips = [
  "Drink water first thing in the morning",
  "Add extra veggies to your meals",
  "Walk after eating",
  "Stretch before bed"
];

document.getElementById("tip-text").textContent =
  tips[new Date().getDate() % tips.length];

document.getElementById("newsletterForm").addEventListener("submit", e => {
  e.preventDefault();
  const email = document.getElementById("newsletterEmail").value;
  if (!/\S+@\S+\.\S+/.test(email)) {
    alert("Invalid email");
    return;
  }
  localStorage.setItem("newsletter", email);
  alert("Subscribed!");
});
