"use strict";
(function () {
  const { getProduct, openInquiryModal } = window.AmarlalStore;

  const RITUALS = [
    {
      id: "after-meal",
      cat: "gut",
      eyebrow: "GUT & AFTER-MEAL CARE",
      title: "After-Meal Ease",
      desc: "Your familiar finish to a meal. Three kitchen favourites for a fragrant cup and refreshing everyday recipes.",
      tags: ["Fennel", "Cumin", "Ajwain"],
      img: "images/img-24.png",
      bg: "#E9F4EC",
      border: "#1C553E",
      accent: "#1C553E",
      productIds: ["ajwain-whole", "whole-jeera", "ginger-powder"],
      steps: [
        "Dry-roast 1 tsp whole ajwain and 1 tsp Unjha jeera for 30 seconds until aromatic.",
        "Simmer in 200 ml warm water with a pinch of Amarlal Ginger Powder for 3 minutes.",
        "Strain into a cup and sip slowly 15 minutes after lunch or dinner."
      ]
    },
    {
      id: "evening-unwind",
      cat: "sleep",
      eyebrow: "SLEEP & WIND-DOWN",
      title: "Evening Unwind",
      desc: "A slower evening starts with a fragrant cup. Choose a light infusion or gently spiced cardamom-nutmeg milk.",
      tags: ["Cardamom", "Turmeric", "Cinnamon"],
      img: "images/img-23.png",
      bg: "#EFEAF8",
      border: "#542C8C",
      accent: "#542C8C",
      productIds: ["green-cardamom", "turmeric-powder", "chai-masala"],
      steps: [
        "Lightly crush 2 pods of Aromatic Green Elaichi.",
        "Warm 200 ml milk (or oat/almond milk) with ¼ tsp Amarlal Turmeric Powder.",
        "Sweeten gently with jaggery if desired and drink 30 minutes before bed."
      ]
    },
    {
      id: "golden-care",
      cat: "seasonal",
      wide: true,
      eyebrow: "HALDI & SPICES · SEASONAL CARE",
      title: "Golden Care",
      desc: "Your golden cup for changing seasons. Amarlal Golden Care brings familiar kitchen spices together — turmeric, sunth, and black pepper for natural warmth.",
      tags: ["Turmeric", "Black Pepper", "Ginger"],
      dose: [
        { val: "2 g", sub: "Haldi + Sunth" },
        { val: "200 ml", sub: "Warm milk" }
      ],
      doseNote: "A little stir.\nYour golden ritual.",
      img: "images/img-05.jpg",
      bg: "#FAEECC",
      border: "#8E5D00",
      accent: "#8E5D00",
      productIds: ["turmeric-powder", "black-pepper-whole", "ginger-powder"],
      steps: [
        "Whisk ½ tsp Amarlal Turmeric Powder, a pinch of crushed Kali Mirch, and ¼ tsp Sunth into 200 ml hot milk.",
        "Simmer on low flame for 2 minutes so the curcumin and essential oils bloom.",
        "Pour into your favourite mug and enjoy warm."
      ]
    },
    {
      id: "everyday-nourish",
      cat: "women",
      eyebrow: "WOMEN'S EVERYDAY NOURISHMENT",
      title: "Everyday Nourish",
      desc: "A little everyday care, one spoon at a time. Warm ginger, roasted cumin, and golden turmeric for bowls, dal, and morning tonics.",
      tags: ["Turmeric", "Cumin", "Pepramool"],
      img: "images/img-26.png",
      bg: "#F8E9D8",
      border: "#8A3A00",
      accent: "#8A3A00",
      productIds: ["pepramool-powder", "turmeric-powder", "whole-jeera"],
      steps: [
        "Simmer ½ tsp Pepramool (Ganthoda) Powder with a pinch of Haldi in warm water or jaggery milk.",
        "Alternatively, toss roasted cumin & ginger into warm moong dal or vegetable bowls.",
        "Make it part of your mid-morning routine."
      ]
    },
    {
      id: "comfort-days",
      cat: "period",
      eyebrow: "PERIOD-DAY COMFORT",
      title: "Comfort Days",
      desc: "Something warm for the days you need extra care. A soothing ginger-and-cardamom cup and a little time for yourself.",
      tags: ["Dry ginger", "Pepramool", "Cardamom"],
      img: "images/img-12.webp",
      bg: "#F8DFDD",
      border: "#8A1D2A",
      accent: "#8A1D2A",
      productIds: ["winter-combo", "green-cardamom"],
      steps: [
        "Boil 250 ml water with ½ tsp Amarlal Ginger Powder (Sunth) and 1 crushed green elaichi.",
        "Add a small piece of jaggery and ¼ tsp Pepramool Powder.",
        "Steep for 3 minutes, strain, and sip warm."
      ]
    }
  ];

  const RECIPES = {
    "one-min-dressing": {
      eyebrow: "01 / STIR & SPOON",
      title: "The one-minute ginger-turmeric dressing",
      desc: "Warm, bright, and ready for salads, khichdi bowls, or steamed sprouts.",
      productIds: ["turmeric-powder", "ginger-powder", "whole-jeera"],
      steps: [
        "Whisk 2 tbsp cold-pressed sesame or groundnut oil with 1 tbsp lemon juice.",
        "Stir in ¼ tsp Amarlal Turmeric Powder, ¼ tsp Ginger Powder, and a pinch of roasted crushed jeera.",
        "Drizzle generously over warm bowls or roasted vegetables."
      ]
    },
    "little-kesar": {
      eyebrow: "02 / SOAK & STIR",
      title: "A little cardamom. A lovely evening.",
      desc: "A fragrant cardamom-turmeric warm milk recipe to slow down your night.",
      productIds: ["green-cardamom", "turmeric-powder"],
      steps: [
        "Crush 2 Aromatic Green Elaichi pods in a mortar.",
        "Simmer gently in 200 ml milk with a tiny pinch of Haldi for 3 minutes.",
        "Rest 1 minute and sip warm before bedtime."
      ]
    },
    "jeera-chaas": {
      eyebrow: "03 / WHISK & SIP",
      title: "Jeera chaas. Always a good idea.",
      desc: "A cooling, everyday Gujarati buttermilk refresher after lunch.",
      productIds: ["whole-jeera", "ajwain-whole", "chaat-masala"],
      steps: [
        "Whisk ½ cup fresh dahi with 1 cup chilled water until frothy.",
        "Dry-roast and crush ½ tsp Unjha Jeera + a pinch of Ajwain, then stir into the buttermilk.",
        "Finish with a pinch of Amarlal Chaat Masala and chopped coriander."
      ]
    }
  };

  let activeFilter = "all";
  const kitsGrid = document.getElementById("kitsGrid");
  const kitModalBg = document.getElementById("kitModalBg");
  const kitModalBody = document.getElementById("kitModalBody");

  function renderKits() {
    if (!kitsGrid) return;
    const list = activeFilter === "all" ? RITUALS : RITUALS.filter(r => r.cat === activeFilter);
    kitsGrid.innerHTML = list.map(r => {
      const doseHTML = r.dose ? `
        <div class="kit-dose">
          ${r.dose.map(d => `<div><strong>${d.val}</strong><small>${d.sub}</small></div>`).join('<span style="font-size:18px;opacity:.5">+</span>')}
          <small style="margin-left:auto;white-space:pre-line;line-height:1.35">${r.doseNote}</small>
        </div>` : "";
      return `
        <article class="kit-card ${r.wide && activeFilter === "all" ? "wide" : ""}" style="--kbg:${r.bg};--kb:${r.border};--kacc:${r.accent}">
          <div class="kit-visual">
            <img src="${r.img}" alt="${r.title}" loading="lazy">
          </div>
          <div class="kit-body">
            <span class="mono">${r.eyebrow}</span>
            <h3>${r.title}</h3>
            <p>${r.desc}</p>
            <div class="kit-tags">${r.tags.map(t => `<span>${t}</span>`).join("")}</div>
            ${doseHTML}
            <button type="button" class="btn sm" data-open-kit="${r.id}">Explore kit →</button>
          </div>
        </article>
      `;
    }).join("");

    kitsGrid.querySelectorAll("[data-open-kit]").forEach(btn => {
      btn.addEventListener("click", () => {
        const kit = RITUALS.find(x => x.id === btn.getAttribute("data-open-kit"));
        if (kit) openDetailModal(kit);
      });
    });
  }

  function openDetailModal(item) {
    if (!kitModalBg || !kitModalBody) return;
    const prods = (item.productIds || []).map(getProduct);
    kitModalBody.innerHTML = `
      <span class="mono" style="color:#6d6154">${item.eyebrow}</span>
      <h3>${item.title}</h3>
      <p style="font-size:13.5px;color:#4a4138;margin-bottom:12px">${item.desc}</p>
      <strong class="mono" style="font-size:9.5px;color:#141210">HOW TO PREPARE</strong>
      <ol>${item.steps.map(s => `<li>${s}</li>`).join("")}</ol>
      <strong class="mono" style="font-size:9.5px;color:#141210;display:block;margin-bottom:8px">AMARLAL INGREDIENTS FOR THIS RITUAL</strong>
      ${prods.map(p => `
        <div class="kit-ing-row">
          <div style="display:flex;align-items:center;gap:10px">
            <img src="${p.img}" alt="${p.name}" style="width:44px;height:44px;border-radius:8px;object-fit:cover">
            <div>
              <strong style="font-size:13px;display:block">${p.name}</strong>
              <small class="mono" style="font-size:9px;color:#776c5e">${p.weight} · ₹${p.price}</small>
            </div>
          </div>
          <button type="button" class="btn sm" data-modal-enq="${p.id}">Enquire →</button>
        </div>
      `).join("")}
      <button type="button" class="btn forest" style="width:100%;margin-top:10px" id="addAllKitBtn">Send inquiry for all ${prods.length} spices →</button>
    `;

    kitModalBody.querySelectorAll("[data-modal-enq]").forEach(btn => {
      btn.addEventListener("click", () => {
        kitModalBg.hidden = true;
        openInquiryModal(btn.getAttribute("data-modal-enq"), false);
      });
    });
    document.getElementById("addAllKitBtn")?.addEventListener("click", () => {
      kitModalBg.hidden = true;
      openInquiryModal(prods[0]?.id || null, false);
    });
    kitModalBg.hidden = false;
  }

  document.getElementById("kitModalClose")?.addEventListener("click", () => { kitModalBg.hidden = true; });
  kitModalBg?.addEventListener("click", e => { if (e.target === kitModalBg) kitModalBg.hidden = true; });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && kitModalBg) kitModalBg.hidden = true; });

  // Category filter pills
  document.querySelectorAll("[data-ritual-cat]").forEach(btn => {
    btn.addEventListener("click", () => {
      activeFilter = btn.getAttribute("data-ritual-cat");
      document.querySelectorAll("[data-ritual-cat]").forEach(b => b.classList.toggle("active", b === btn));
      renderKits();
    });
  });

  // Hero sticker opens Golden Care
  document.getElementById("heroGoldenSticker")?.addEventListener("click", () => {
    openDetailModal(RITUALS[2]);
  });

  // Beyond the cup recipe buttons
  document.querySelectorAll("[data-recipe]").forEach(btn => {
    btn.addEventListener("click", () => {
      const rec = RECIPES[btn.getAttribute("data-recipe")];
      if (rec) openDetailModal(rec);
    });
  });

  // 3-Question Quiz
  const QUESTIONS = [
    {
      q: "When would you like a little care?",
      opts: [
        { label: "After lunch or dinner", rec: "after-meal" },
        { label: "At the end of the day", rec: "evening-unwind" },
        { label: "On a cool or rainy day", rec: "golden-care" },
        { label: "With my everyday meals", rec: "everyday-nourish" },
        { label: "During my period", rec: "comfort-days" }
      ]
    },
    {
      q: "How do you like taking your spice ritual?",
      opts: [
        { label: "Warm in milk or water", rec: "golden-care" },
        { label: "Light roasted spice infusion", rec: "after-meal" },
        { label: "Whisked into chaas or bowls", rec: "everyday-nourish" },
        { label: "Slow soothing herbal cup", rec: "evening-unwind" }
      ]
    },
    {
      q: "What matters most right now?",
      opts: [
        { label: "Light digestion", rec: "after-meal" },
        { label: "Calm sleep & rest", rec: "evening-unwind" },
        { label: "Seasonal immunity & warmth", rec: "golden-care" },
        { label: "Period or winter comfort", rec: "comfort-days" }
      ]
    }
  ];

  const quizBox = document.getElementById("quizBox");
  let qStep = 0;
  let qVotes = {};
  let qSelection = null;

  function renderQuiz() {
    if (!quizBox) return;
    if (qStep >= QUESTIONS.length) {
      let bestId = "golden-care";
      let max = -1;
      Object.entries(qVotes).forEach(([k, v]) => { if (v > max) { max = v; bestId = k; } });
      const kit = RITUALS.find(r => r.id === bestId) || RITUALS[2];
      quizBox.innerHTML = `
        <div class="quiz-top">
          <span class="mono" style="color:#542C8C">YOUR RECOMMENDED RITUAL</span>
          <div class="quiz-bars"><i class="on"></i><i class="on"></i><i class="on"></i></div>
        </div>
        <div class="quiz-result">
          <span class="mono" style="font-size:9px">${kit.eyebrow}</span>
          <h4>${kit.title}</h4>
          <p style="font-size:13px;color:#4a3f5c;margin-bottom:14px">${kit.desc}</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button type="button" class="btn sm" id="quizOpenKit">Explore ritual &amp; recipe →</button>
            <button type="button" class="btn cream sm" id="quizRestart">Retake quiz</button>
          </div>
        </div>
      `;
      document.getElementById("quizOpenKit")?.addEventListener("click", () => openDetailModal(kit));
      document.getElementById("quizRestart")?.addEventListener("click", () => {
        qStep = 0; qVotes = {}; qSelection = null; renderQuiz();
      });
      return;
    }

    const cur = QUESTIONS[qStep];
    quizBox.innerHTML = `
      <div class="quiz-top">
        <span class="mono" style="color:#7d6b99">QUESTION ${qStep + 1} OF ${QUESTIONS.length}</span>
        <div class="quiz-bars">
          ${QUESTIONS.map((_, i) => `<i class="${i <= qStep ? "on" : ""}"></i>`).join("")}
        </div>
      </div>
      <h3>${cur.q}</h3>
      <div class="quiz-opts">
        ${cur.opts.map((o, idx) => `
          <button type="button" class="quiz-opt ${qSelection === idx ? "selected" : ""}" data-qidx="${idx}">${o.label}</button>
        `).join("")}
      </div>
      <button type="button" class="btn sm" id="quizNextBtn" ${qSelection === null ? 'style="opacity:.6"' : ""}>
        ${qStep === QUESTIONS.length - 1 ? "See my ritual →" : "Next →"}
      </button>
    `;

    quizBox.querySelectorAll("[data-qidx]").forEach(btn => {
      btn.addEventListener("click", () => {
        qSelection = Number(btn.getAttribute("data-qidx"));
        quizBox.querySelectorAll("[data-qidx]").forEach(b => b.classList.toggle("selected", b === btn));
        document.getElementById("quizNextBtn").style.opacity = "1";
      });
    });

    document.getElementById("quizNextBtn")?.addEventListener("click", () => {
      if (qSelection === null) {
        showToast("Pick an option to continue");
        return;
      }
      const chosenRec = cur.opts[qSelection].rec;
      qVotes[chosenRec] = (qVotes[chosenRec] || 0) + 1;
      qStep++;
      qSelection = null;
      renderQuiz();
    });
  }

  // FAQ Accordion
  document.querySelectorAll(".faq-q").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const was = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach(x => x.classList.remove("open"));
      if (!was) item.classList.add("open");
    });
  });

  renderKits();
  renderQuiz();
})();
