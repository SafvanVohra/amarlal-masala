"use strict";
(function () {
  const { getProduct, openInquiryModal, showToast } = window.AmarlalStore;

  const ARTICLES = [
    {
      id: "khaman-dhokla",
      cat: "recipes",
      catLabel: "GUJARATI CLASSIC · 15 MIN",
      title: "Surti Khaman Dhokla with sizzling mustard & green chilli tadka",
      excerpt: "Light, airy, sponge-soft khaman made in 15 minutes with Instant Khaman Mix and a pinch of Haldi.",
      time: "15 MIN",
      img: "images/img-14.jpg",
      products: ["khaman-mix", "turmeric-powder", "whole-jeera"],
      steps: [
        "Whisk 1 cup Amarlal Instant Khaman Mix with water and 1 tbsp oil into a smooth lump-free batter.",
        "Steam on high flame for 12–14 minutes until a toothpick comes out clean.",
        "Pour sizzling tadka of mustard seeds, curry leaves, green chillies, and sweet-sour water over cut cubes."
      ]
    },
    {
      id: "godhra-chai",
      cat: "recipes",
      catLabel: "MORNING RITUAL · 6 MIN",
      title: "Godhra Special Adrak-Masala Chai for rainy afternoons",
      excerpt: "Slow-simmered tea leaves finished with crushed ginger, elaichi, and Amarlal Chai Masala.",
      time: "6 MIN",
      img: "images/img-34.jpg",
      products: ["chai-masala", "ginger-powder", "green-cardamom"],
      steps: [
        "Simmer 1 cup water with tea leaves and sugar for 2 minutes until deep amber.",
        "Add 1 cup milk and ½ tsp Godhra Special Chai Masala.",
        "Boil twice for rich aroma, strain, and serve steaming hot."
      ]
    },
    {
      id: "crispy-gota",
      cat: "farsan",
      catLabel: "MONSOON FARSAN · 20 MIN",
      title: "Crisp-outside, cloud-soft Methi Gota with chutney",
      excerpt: "Why resting the Methi Gota batter for 10 minutes makes every bhajiya pillowy inside.",
      time: "20 MIN",
      img: "images/img-33.jpg",
      products: ["gota-mix", "ajwain-whole", "hot-chili-powder"],
      steps: [
        "Mix Amarlal Methi Gota Mix with chopped fresh methi, coriander, and water; rest 10 minutes.",
        "Pinch small rounds into medium-hot oil and fry until golden brown.",
        "Serve immediately with green chutney, fried chillies, and masala chai."
      ]
    },
    {
      id: "chorafali-chaat",
      cat: "farsan",
      catLabel: "STREET SNACK · 8 MIN",
      title: "Festive Chorafali dusted with tangy Chaat & Hot Mirchi",
      excerpt: "Light, puffed Gujarati chorafali strips tossed warm with red chilli and kala namak spice dust.",
      time: "8 MIN",
      img: "images/img-03.jpg",
      products: ["chorafali-ready", "chaat-masala", "hot-chili-powder"],
      steps: [
        "Flash-fry Amarlal Ready-to-Fry Chorafali strips in hot oil for 4–5 seconds each.",
        "Drain onto paper and immediately dust with Chaat Masala + a pinch of Double Hot Chili Powder.",
        "Store in an airtight tin once completely cool."
      ]
    },
    {
      id: "winter-sunth-kadha",
      cat: "spice-notes",
      catLabel: "WINTER WELLNESS · 10 MIN",
      title: "Sunth & Pepramool: Gujarat's oldest winter warmer",
      excerpt: "How dry ginger and ganthoda root warm up cold mornings in tea, raab, and laddoos.",
      time: "10 MIN",
      img: "images/img-04.jpg",
      products: ["winter-combo", "ginger-powder", "pepramool-powder"],
      steps: [
        "Warm 1 tsp ghee in a small pan and lightly toast 1 tbsp wheat flour or bajra.",
        "Whisk in warm milk/water, jaggery, ½ tsp Ginger Powder, and ¼ tsp Pepramool Powder.",
        "Simmer 3 minutes and drink warm."
      ]
    },
    {
      id: "soyakesar-pulao",
      cat: "recipes",
      catLabel: "WEEKDAY DINNER · 20 MIN",
      title: "One-pot Masala SoyaKesar Pulao with Royal Garam Masala",
      excerpt: "High-protein weeknight dinner that tastes like Sunday lunch in a single pressure cooker.",
      time: "20 MIN",
      img: "images/img-11.jpg",
      products: ["soya-chunks-100", "garam-masala", "turmeric-powder"],
      steps: [
        "Soak SoyaKesar Pure Soya Chunks in warm salted water for 10 minutes, then squeeze dry.",
        "Sauté onions, whole jeera, turmeric, chilli, and Royal Garam Masala in ghee.",
        "Toss in soaked basmati rice and soya chunks; cook 2 whistles and fluff."
      ]
    },
    {
      id: "golden-dal-tadka",
      cat: "recipes",
      catLabel: "EVERYDAY KITCHEN · 25 MIN",
      title: "Why blooming Haldi in warm ghee changes your everyday dal",
      excerpt: "A quick science-backed tip on fat-soluble curcumin and bright colour without bitter raw taste.",
      time: "25 MIN",
      img: "images/img-05.jpg",
      products: ["turmeric-powder", "dhana-jeera", "whole-jeera"],
      steps: [
        "Pressure cook toor dal with just a pinch of salt and ¼ tsp Haldi.",
        "In a small tadka pan, heat ghee, crackle Unjha Jeera, then turn heat low before adding Kashmiri Mirchi and Dhana-Jeera.",
        "Pour sizzling tadka over hot dal and cover for 2 minutes."
      ]
    },
    {
      id: "khichiya-papad-platter",
      cat: "farsan",
      catLabel: "CRUNCHY SIDE · 5 MIN",
      title: "Roasted Khichiya Rice Papad topped with peanut-chilli crunch",
      excerpt: "Light jeera-kissed rice papads crisped over open flame and dressed for instant evening snacks.",
      time: "5 MIN",
      img: "images/img-09.jpg",
      products: ["khichiya-papad", "chaat-masala", "kashmiri-chilli"],
      steps: [
        "Roast Khichiya Rice Papad over low flame or microwave for 45 seconds until crisp.",
        "Brush lightly with melted butter or oil.",
        "Top with finely chopped onion, tomato, coriander, and a sprinkle of Chaat Masala."
      ]
    },
    {
      id: "cool-grinding-guide",
      cat: "spice-notes",
      catLabel: "SPICE KNOW-HOW · 4 MIN READ",
      title: "Cold grinding vs hot mills: why your spice jar goes flat in month two",
      excerpt: "What happens above 60°C inside ordinary chakki grinders, and how Godhra's cool grind locks oils in.",
      time: "4 MIN",
      img: "images/img-06.jpg",
      products: ["turmeric-powder", "hot-chili-powder", "dhana-jeera"],
      steps: [
        "High-speed hammer mills spike temperatures past 70°C, boiling off delicate citrusy and earthy terpenes.",
        "Amarlal grinds below 40°C so turmeric stays vivid gold and chilli stays aromatic.",
        "Store pouches away from stove steam for year-round freshness."
      ]
    },
    {
      id: "monsoon-storage-tips",
      cat: "tips",
      catLabel: "KITCHEN TIPS · 3 MIN READ",
      title: "How to keep your masala dabba lump-free during Gujarat monsoons",
      excerpt: "Four simple storage habits that protect your papads, whole seeds, and ground powders from humidity.",
      time: "3 MIN",
      img: "images/img-10.jpg",
      products: ["masala-papad", "whole-jeera", "black-pepper-whole"],
      steps: [
        "Never scoop spices directly over a steaming pot — spoon into a small dry bowl first.",
        "Use a dry, cool ceramic or stainless dabba away from sunlight.",
        "Keep resealable Amarlal refill pouches clipped tight inside a cool cupboard."
      ]
    },
    {
      id: "festive-mathia-guide",
      cat: "farsan",
      catLabel: "DIWALI SPECIAL · 25 MIN",
      title: "Rolling paper-thin Diwali Mathia that bubbles like home",
      excerpt: "The secret proportion of carom, black pepper, and resting time for crisp festive mathia.",
      time: "25 MIN",
      img: "images/img-36.jpg",
      products: ["mathia-festive", "ajwain-whole", "black-pepper-whole"],
      steps: [
        "Knead Amarlal Festive Mathia Mix into a firm, tight dough with lukewarm water.",
        "Rest 20 minutes under a damp cloth, then roll into thin 5-inch discs.",
        "Fry in hot oil for 10 seconds per side until pale golden and blistered."
      ]
    },
    {
      id: "everyday-masala-dabba",
      cat: "tips",
      catLabel: "STARTER GUIDE · 5 MIN READ",
      title: "The 6 spices every new kitchen needs before buying anything else",
      excerpt: "Skip the 20-jar clutter. Start with these six essentials from Godhra and cook 90% of Indian dinners.",
      time: "5 MIN",
      img: "images/img-35.jpg",
      products: ["gujarati-starter-combo", "turmeric-powder", "garam-masala"],
      steps: [
        "Fill your dabba with: Haldi, Lal Mirchi, Dhana-Jeera, Whole Jeera, Garam Masala, and Sunth Ginger Powder.",
        "Keep Whole Elaichi and Chai Masala in airtight jars for morning tea and desserts.",
        "Replenish small amounts monthly for peak aroma."
      ]
    }
  ];

  let activeCat = "all";
  let searchTerm = "";
  let sortMode = "newest";
  let showLimit = 9;
  let heroIndex = 0;

  // Hero Spotlight Carousel
  const spotImg = document.getElementById("spotImg");
  const spotCat = document.getElementById("spotCat");
  const spotTitle = document.getElementById("spotTitle");
  const spotTime = document.getElementById("spotTime");
  const spotReadBtn = document.getElementById("spotReadBtn");

  function renderSpot() {
    const a = ARTICLES[heroIndex % ARTICLES.length];
    if (spotImg) { spotImg.src = a.img; spotImg.alt = a.title; }
    if (spotCat) spotCat.textContent = a.catLabel;
    if (spotTitle) spotTitle.textContent = a.title;
    if (spotTime) spotTime.textContent = a.time;
    if (spotReadBtn) spotReadBtn.onclick = () => openArticleModal(a);
  }
  document.getElementById("spotPrev")?.addEventListener("click", () => {
    heroIndex = (heroIndex - 1 + ARTICLES.length) % ARTICLES.length;
    renderSpot();
  });
  document.getElementById("spotNext")?.addEventListener("click", () => {
    heroIndex = (heroIndex + 1) % ARTICLES.length;
    renderSpot();
  });

  // Hero Search & Quick Tags
  const heroSearchInput = document.getElementById("heroSearchInput");
  const archiveSearchInput = document.getElementById("archiveSearchInput");
  function applySearch(val, scroll = true) {
    searchTerm = val.trim().toLowerCase();
    if (heroSearchInput && heroSearchInput.value !== val) heroSearchInput.value = val;
    if (archiveSearchInput && archiveSearchInput.value !== val) archiveSearchInput.value = val;
    showLimit = ARTICLES.length;
    renderArchive();
    if (scroll) document.getElementById("archive")?.scrollIntoView({ behavior: "smooth" });
  }
  document.getElementById("heroSearchBtn")?.addEventListener("click", () => applySearch(heroSearchInput.value, true));
  heroSearchInput?.addEventListener("keydown", e => { if (e.key === "Enter") applySearch(heroSearchInput.value, true); });
  archiveSearchInput?.addEventListener("input", () => applySearch(archiveSearchInput.value, false));
  document.querySelectorAll("[data-hero-tag]").forEach(btn => {
    btn.addEventListener("click", () => applySearch(btn.getAttribute("data-hero-tag"), true));
  });

  // Archive Filter & Grid
  const archGrid = document.getElementById("archGrid");
  const loadMoreBtn = document.getElementById("loadMoreBtn");

  function getFilteredArticles() {
    let list = ARTICLES.slice();
    if (activeCat !== "all") list = list.filter(a => a.cat === activeCat);
    if (searchTerm) {
      list = list.filter(a =>
        a.title.toLowerCase().includes(searchTerm) ||
        a.excerpt.toLowerCase().includes(searchTerm) ||
        a.catLabel.toLowerCase().includes(searchTerm)
      );
    }
    if (sortMode === "quickest") {
      list.sort((a, b) => parseInt(a.time, 10) - parseInt(b.time, 10));
    }
    return list;
  }

  function renderArchive() {
    if (!archGrid) return;
    const filtered = getFilteredArticles();
    const visible = filtered.slice(0, showLimit);

    if (!visible.length) {
      archGrid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:42px;background:#fff;border:1.5px solid var(--ink);border-radius:16px"><strong>No recipes or notes match “${searchTerm}”.</strong><div style="margin-top:12px"><button type="button" class="btn sm" id="resetArchBtn">Reset filters</button></div></div>`;
      document.getElementById("resetArchBtn")?.addEventListener("click", () => { activeCat = "all"; applySearch("", false); document.querySelectorAll(".a-pill").forEach(p => p.classList.toggle("active", p.getAttribute("data-arch-cat") === "all")); });
      if (loadMoreBtn) loadMoreBtn.hidden = true;
      return;
    }

    archGrid.innerHTML = visible.map(a => `
      <article class="r-card" data-art-id="${a.id}">
        <div class="r-thumb">
          <span class="r-time">${a.time}</span>
          <img src="${a.img}" alt="${a.title}" loading="lazy">
        </div>
        <div class="r-body">
          <span class="mono">${a.catLabel}</span>
          <h3>${a.title}</h3>
          <p>${a.excerpt}</p>
          <div class="r-foot">
            <span>Read recipe</span>
            <span class="r-go">→</span>
          </div>
        </div>
      </article>
    `).join("");

    archGrid.querySelectorAll("[data-art-id]").forEach(card => {
      card.addEventListener("click", () => {
        const art = ARTICLES.find(x => x.id === card.getAttribute("data-art-id"));
        if (art) openArticleModal(art);
      });
    });

    if (loadMoreBtn) loadMoreBtn.hidden = visible.length >= filtered.length;
  }

  document.querySelectorAll("[data-arch-cat]").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCat = btn.getAttribute("data-arch-cat");
      document.querySelectorAll("[data-arch-cat]").forEach(b => b.classList.toggle("active", b === btn));
      showLimit = 9;
      renderArchive();
    });
  });

  document.getElementById("archSort")?.addEventListener("change", e => {
    sortMode = e.target.value;
    renderArchive();
  });

  loadMoreBtn?.addEventListener("click", () => {
    showLimit = ARTICLES.length;
    renderArchive();
  });

  // Debate cards toggle
  document.querySelectorAll(".arg-card").forEach(card => {
    card.addEventListener("click", () => card.classList.toggle("open"));
  });

  // Blog Spinner
  let spinArt = ARTICLES[0];
  function updateBlogSpin(a) {
    spinArt = a;
    const img = document.getElementById("blogSpinImg");
    const cat = document.getElementById("blogSpinCat");
    const title = document.getElementById("blogSpinTitle");
    if (img) { img.src = a.img; img.alt = a.title; }
    if (cat) cat.textContent = a.catLabel;
    if (title) title.textContent = a.title;
  }
  document.getElementById("blogSpinBtn")?.addEventListener("click", () => {
    let ticks = 0;
    const iv = setInterval(() => {
      updateBlogSpin(ARTICLES[Math.floor(Math.random() * ARTICLES.length)]);
      ticks++;
      if (ticks >= 7) clearInterval(iv);
    }, 75);
  });
  document.getElementById("blogSpinReadBtn")?.addEventListener("click", () => openArticleModal(spinArt));
  document.getElementById("blogSpinCardBtn")?.addEventListener("click", () => openArticleModal(spinArt));

  // Crack the Rack Strip
  const rackIds = [
    { id: "turmeric-powder", bg: "#FFE9A8" },
    { id: "hot-chili-powder", bg: "#DCEEFF" },
    { id: "ginger-powder", bg: "#E6D6FF" },
    { id: "dhana-jeera", bg: "#D7F5E3" },
    { id: "garam-masala", bg: "#FFD6D9" }
  ];
  const rackGrid = document.getElementById("rackGrid");
  if (rackGrid) {
    rackGrid.innerHTML = rackIds.map(r => {
      const p = getProduct(r.id);
      return `
        <article class="rk-card">
          <div class="rk-thumb" style="--rc:${r.bg}"><img src="${p.img}" alt="${p.name}" loading="lazy"></div>
          <h4>${p.name}</h4>
          <small>${p.weight}</small>
          <strong>₹${p.price}</strong>
          <button type="button" class="btn" data-rack-enq="${p.id}">Enquire →</button>
        </article>
      `;
    }).join("");

    rackGrid.querySelectorAll("[data-rack-enq]").forEach(btn => {
      btn.addEventListener("click", () => openInquiryModal(btn.getAttribute("data-rack-enq"), false));
    });
  }

  // Morning Reads Newsletter
  document.getElementById("morningSubBtn")?.addEventListener("click", () => {
    const inp = document.getElementById("morningEmail");
    const val = inp ? inp.value.trim() : "";
    if (!val || !val.includes("@")) {
      showToast("Please enter a valid email address");
      return;
    }
    inp.value = "";
    showToast("Subscribed to Morning Reads & Sunday Spice Notes!");
  });

  // Recipe Modal Reader
  const recModalBg = document.getElementById("recModalBg");
  const recModalBody = document.getElementById("recModalBody");
  function openArticleModal(a) {
    if (!recModalBg || !recModalBody) return;
    const prods = (a.products || []).map(getProduct);
    recModalBody.innerHTML = `
      <img class="rm-hero" src="${a.img}" alt="${a.title}">
      <span class="mono" style="color:#E24407">${a.catLabel}</span>
      <h3>${a.title}</h3>
      <p style="font-size:13.5px;color:#544b40;margin-bottom:14px">${a.excerpt}</p>
      <strong class="mono" style="font-size:9.5px">METHOD &amp; NOTES</strong>
      <ol>${a.steps.map(s => `<li>${s}</li>`).join("")}</ol>
      <strong class="mono" style="font-size:9.5px;display:block;margin-bottom:8px">SPICES USED IN THIS RECIPE</strong>
      ${prods.map(p => `
        <div class="rm-ing">
          <div style="display:flex;align-items:center;gap:10px">
            <img src="${p.img}" alt="${p.name}" style="width:42px;height:42px;border-radius:8px;object-fit:cover">
            <div><strong style="font-size:13px;display:block">${p.name}</strong><small class="mono" style="font-size:9px;color:#776c5e">${p.weight} · ₹${p.price}</small></div>
          </div>
          <button type="button" class="btn sm" data-rm-enq="${p.id}">Enquire →</button>
        </div>
      `).join("")}
    `;
    recModalBody.querySelectorAll("[data-rm-enq]").forEach(btn => {
      btn.addEventListener("click", () => {
        recModalBg.hidden = true;
        openInquiryModal(btn.getAttribute("data-rm-enq"), false);
      });
    });
    recModalBg.hidden = false;
  }

  document.getElementById("recModalClose")?.addEventListener("click", () => { recModalBg.hidden = true; });
  recModalBg?.addEventListener("click", e => { if (e.target === recModalBg) recModalBg.hidden = true; });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && recModalBg) recModalBg.hidden = true; });

  renderSpot();
  renderArchive();
  updateBlogSpin(ARTICLES[0]);
})();
