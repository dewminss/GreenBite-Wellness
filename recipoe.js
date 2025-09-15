
document.addEventListener('DOMContentLoaded', function () {
 
  const RECIPES = [
    {
      id: 'r1',
      title: 'Avocado Salad',
      desc: 'Fresh and simple.',
      img: 'images/avacado salad new final2.png',
      category: 'lunch',
      ing: ['1 avocado', '1 tomato', '1 tbsp lemon juice', 'salt', 'pepper'],
      steps: ['Cut avocado and tomato.', 'Mix with lemon, salt & pepper.', 'Serve fresh.'],
      nut: { Calories: '200 kcal', Protein: '5 g', Fat: '15 g' }
    },
    {
      id: 'r2',
      title: 'Veggie Bowl',
      desc: 'Quick and filling.',
      img: 'images/vegi bowl.jpg',
      category: 'dinner',
      ing: ['1 cup quinoa', '1 cup broccoli', '1 sweet potato', '2 tbsp tahini'],
      steps: ['Cook quinoa.', 'Roast/steam veggies.', 'Assemble bowl and drizzle tahini.'],
      nut: { Calories: '350 kcal', Protein: '10 g', Fiber: '8 g' }
    },
    {
      id: 'r3',
      title: 'Berry Parfait',
      desc: 'Sweet and healthy.',
      img: 'images/berryy.jpg',
      category: 'breakfast',
      ing: ['200g yogurt', 'Mixed berries', '2 tbsp granola', 'honey (opt)'],
      steps: ['Layer yogurt, berries and granola in a glass.', 'Drizzle honey if you like.'],
      nut: { Calories: '220 kcal', Protein: '7 g', Carbs: '30 g' }
    }
  ];

  // --- DOM refs  ---
  const grid = document.getElementById('grid');
  const search = document.getElementById('search');
  const category = document.getElementById('category');

  
  const modalBg = document.createElement('div');
  modalBg.className = 'modal-bg';
  modalBg.style.display = 'none';
  modalBg.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true" style="max-width:700px;">
      <button class="close" id="modalClose" style="float:right">✕</button>
      <h2 id="mTitle"></h2>
      <p id="mDesc" class="small"></p>
      <img id="mImg" src="" alt="" style="width:100%;max-height:260px;object-fit:cover;border-radius:6px;margin:8px 0">
      <h3>Ingredients</h3><ul id="mIng"></ul>
      <h3>Steps</h3><ol id="mSteps"></ol>
      <h3>Nutrition</h3><table id="mNut"><tbody></tbody></table>
    </div>
  `;
  document.body.appendChild(modalBg);

 
  modalBg.querySelector('#modalClose').onclick = () => (modalBg.style.display = 'none');
  modalBg.addEventListener('click', (e) => { if (e.target === modalBg) modalBg.style.display = 'none'; });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') modalBg.style.display = 'none'; });

  
  function openModal(r) {
    modalBg.querySelector('#mTitle').textContent = r.title;
    modalBg.querySelector('#mDesc').textContent = r.desc;
    const img = modalBg.querySelector('#mImg');
    img.src = r.img || '';
    img.alt = r.title || '';

    modalBg.querySelector('#mIng').innerHTML = (r.ing || []).map(i=>`<li>${i}</li>`).join('');
    modalBg.querySelector('#mSteps').innerHTML = (r.steps || []).map(s=>`<li>${s}</li>`).join('');

    const tbody = modalBg.querySelector('#mNut tbody');
    tbody.innerHTML = Object.entries(r.nut || {}).map(([k,v]) => `<tr><th style="text-align:left;padding:6px;border:1px solid #ddd;background:#f7f7f7">${k}</th><td style="padding:6px;border:1px solid #ddd">${v}</td></tr>`).join('');

    modalBg.style.display = 'flex';
  }

 
  function render(list) {
    grid.innerHTML = '';
    if (!list || list.length === 0) {
      grid.innerHTML = '<p style="padding:20px;color:#666">No recipes found.</p>';
      return;
    }
    list.forEach(r => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `<img src="${r.img}" alt="${r.title}"><h3>${r.title}</h3><p>${r.desc}</p>`;
      card.onclick = () => openModal(r);
      grid.appendChild(card);
    });
  }

  
  function applyFilters() {
    const q = (search && search.value || '').toLowerCase().trim();
    const cat = (category && category.value || '').toLowerCase().trim();
    const filtered = RECIPES.filter(r => {
      const matchesCat = !cat || (r.category && r.category.toLowerCase() === cat);
      const matchesQ = !q || r.title.toLowerCase().includes(q) || (r.desc && r.desc.toLowerCase().includes(q)) || (r.ing && r.ing.join(' ').toLowerCase().includes(q));
      return matchesCat && matchesQ;
    });
    render(filtered);
  }

  
  render(RECIPES);
  if (search) search.addEventListener('input', applyFilters);
  if (category) category.addEventListener('change', applyFilters);
});



/* ---three dots mobile--- */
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
      } catch (e) { /* ignore */ }
    });
  }
