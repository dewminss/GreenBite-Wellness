document.getElementById("contactForm").addEventListener("submit", e=>{
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const msg = document.getElementById("message").value.trim();
  if(!name || !/\S+@\S+\.\S+/.test(email) || !msg){
    alert("Please fill the form correctly!");
    return;
  }
  const feedbacks = JSON.parse(localStorage.getItem("feedbacks") || "[]");
  feedbacks.push({name,email,msg});
  localStorage.setItem("feedbacks", JSON.stringify(feedbacks));
  alert("Feedback saved locally!");
  e.target.reset();
});

document.querySelector(".question").addEventListener("click", ()=>{
  const ans = document.querySelector(".answer");
  ans.style.display = ans.style.display==="none" ? "block" : "none";
});
