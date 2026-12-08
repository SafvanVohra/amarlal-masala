"use strict";
(function () {
  const { CATEGORIES, PRODUCTS, DISHES, getProduct, openInquiryModal, showToast } = window.AmarlalStore;

  const state = {
    category: "all",
    dish: null,
    bestsellersOnly: false,
    priceRange: "all",
    query: "",
    sort: "featured",
    limit: 12
  };

  // Parse initial URL query params
  const params = new URLSearchParams(window.location.search);
  if (params.get("cat")) state.category = params.get("cat");
  if (params.get("dish")) state.dish = params.get("dish");
  if (params.get("q")) state.query = params.get("q");
  if (params.get("filter") === "bestsellers") state.bestsellersOnly = true;

  const shelfGrid = document.getElementById("shelvesGrid");
  const catPills = document.getElementById("catPills");
  const prodGrid = document.getElementById("prodGrid");
  const prodCount = document.getElementById("prodCount");
  const activeFilterChip = document.getElementById("activeFilterChip");
  const showMoreWrap = document.getElementById("showMoreWrap");
  const showMoreBtn = document.getElementById("showMoreBtn");
  const showingTxt = document.getElementById("showingTxt");
  const progressFill = document.getElementById("progressFill");
  const crumbCurrent = document.getElementById("crumbCurrent");
  const sortSelect = document.getElementById("sortSelect");
  const filterToggleBtn = document.getElementById("filterToggleBtn");
  const filterPanel = document.getElementById("filterPanel");

  function renderShelves() {
    if (!shelfGrid) return;
    shelfGrid.innerHTML = CATEGORIES.map(c => `
      <button type="button" class="shelf-card ${state.category === c.id ? "active" : ""}" data-shelf="${c.id}" style="--sbg:${c.shelfBg};--sfoot:${c.shelfFoot};--stx:${c.tx}">
        <div class="shelf-card-img"><img src="${c.img}" alt="${c.label}" loading="lazy"></div>
        <div class="shelf-card-foot"><span>${c.label}</span><span>→</span></div>
      </button>
    `).join("");

    shelfGrid.querySelectorAll("[data-shelf]").forEach(btn => {
      btn.addEventListener("click", () => {
        selectCategory(btn.getAttribute("data-shelf"), true);
      });
    });
  }

  function renderCategoryPills() {
    if (!catPills) return;
    const pillDefs = [
      { id: "all", label: "Everything", count: PRODUCTS.length },
      { id: "whole", label: "Whole", count: PRODUCTS.filter(p => p.category === "whole").length },
      { id: "powders", label: "Powders", count: PRODUCTS.filter(p => p.category === "powders").length },
      { id: "masalas", label: "Masalas", count: PRODUCTS.filter(p => p.category === "masalas").length },
      { id: "seasonings", label: "Seasonings", count: PRODUCTS.filter(p => p.category === "seasonings").length },
      { id: "ready-to-cook", label: "Ready to cook", count: PRODUCTS.filter(p => p.category === "ready-to-cook").length },
      { id: "staples", label: "Staples", count: PRODUCTS.filter(p => p.category === "staples").length },
      { id: "combos", label: "Combos", count: PRODUCTS.filter(p => p.category === "combos").length }
    ];

    catPills.innerHTML = pillDefs.map(p => `
      <button type="button" class="cat-pill ${state.category === p.id && !state.bestsellersOnly ? "active" : ""}" data-cat="${p.id}">
        ${p.label} <span>${p.count}</span>
      </button>
    `).join("");

    catPills.querySelectorAll("[data-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.bestsellersOnly = false;
        selectCategory(btn.getAttribute("data-cat"), false);
      });
    });
  }

  function getFilteredProducts() {
    let list = PRODUCTS.slice();

    if (state.category !== "all") {
      list = list.filter(p => p.category === state.category);
    }
    if (state.dish) {
      list = list.filter(p => p.dishes.includes(state.dish));
    }
    if (state.bestsellersOnly) {
      list = list.filter(p => p.bestseller);
    }
    if (state.priceRange === "under-75") {
      list = list.filter(p => p.price < 75);
    } else if (state.priceRange === "75-150") {
      list = list.filter(p => p.price >= 75 && p.price <= 150);
    } else if (state.priceRange === "above-150") {
      list = list.filter(p => p.price > 150);
    }
    if (state.query.trim()) {
      const q = state.query.trim().toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q)
      );
    }

    if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (state.sort === "rating") list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);

    return list;
  }

  function productCardHTML(p) {
    const mrpHTML = p.mrp > p.price ? `<s>₹${p.mrp}</s>` : "";
    const badgeHTML = p.bestseller ? `<span class="p-badge">Bestseller</span>` : "";

    return `
      <article class="p-card">
        <div class="p-thumb">
          ${badgeHTML}
          <img src="${p.img}" alt="${p.name}" loading="lazy">
        </div>
        <h3 class="p-title">${p.name}</h3>
        <div class="p-meta">
          <span>${p.weight}</span> · <span class="star">★</span> <strong>${p.rating.toFixed(1)}</strong> <span>(${p.reviews})</span>
        </div>
        <div class="p-foot">
          <div class="p-price">
            <strong>₹${p.price}</strong>
            ${mrpHTML}
          </div>
          <button type="button" class="add-btn" data-enquire="${p.id}">Enquire →</button>
        </div>
      </article>
    `;
  }

  const COLD_BANNER_HTML = `
    <div class="cold-banner">
      <div>
        <h3>Cold-ground, so the <span>oils stay in the spice</span></h3>
        <p>Most mills heat the spice and burn off what you actually taste. Amarlal grinds cool in Godhra, then seals fresh within the same week — so the jar still smells loud in month three.</p>
        <a class="cold-link" href="story.html#process">SEE HOW WE GRIND →</a>
      </div>
      <div class="cold-stats">
        <div class="cold-stat">
          <strong>Same week</strong>
          <span>GROUND TO PACKED</span>
        </div>
        <div class="cold-stat">
          <strong>Resealable</strong>
          <span>EVERY POUCH</span>
        </div>
      </div>
    </div>
  `;

  function renderCatalog() {
    if (!prodGrid) return;
    const filtered = getFilteredProducts();
    const visible = filtered.slice(0, state.limit);

    if (prodCount) {
      prodCount.textContent = `${filtered.length} product${filtered.length === 1 ? "" : "s"}`;
    }

    // Update breadcrumb & active filter chip
    if (crumbCurrent) {
      if (state.category !== "all") {
        const cat = CATEGORIES.find(c => c.id === state.category);
        crumbCurrent.textContent = `PRODUCTS / ${(cat ? cat.label : state.category).toUpperCase()}`;
      } else if (state.bestsellersOnly) {
        crumbCurrent.textContent = "PRODUCTS / BESTSELLERS";
      } else {
        crumbCurrent.textContent = "PRODUCTS";
      }
    }

    if (activeFilterChip) {
      const chips = [];
      if (state.dish) {
        const d = DISHES.find(x => x.id === state.dish);
        chips.push(`Dish: ${d ? d.name : state.dish}`);
      }
      if (state.bestsellersOnly) chips.push("Bestsellers only");
      if (state.query.trim()) chips.push(`Search: “${state.query.trim()}”`);
      if (state.priceRange !== "all") chips.push(`Price: ${state.priceRange}`);
      if (chips.length) {
        activeFilterChip.hidden = false;
        activeFilterChip.textContent = `${chips.join(" · ")}  ✕`;
      } else {
        activeFilterChip.hidden = true;
      }
    }

    if (!visible.length) {
      prodGrid.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:48px 20px;background:#fff;border:1.5px solid var(--ink);border-radius:16px">
          <strong style="font-size:18px;display:block;margin-bottom:8px">No matching spices found</strong>
          <p style="font-size:13px;color:#6d6154;margin-bottom:16px">Try clearing your search or filter to see our full Godhra shelf.</p>
          <button type="button" class="btn yellow" id="resetEmptyBtn">Show all products →</button>
        </div>
      `;
      document.getElementById("resetEmptyBtn")?.addEventListener("click", resetAllFilters);
      if (showMoreWrap) showMoreWrap.hidden = true;
      return;
    }

    // Build grid HTML with inline cold-ground banner after 8 items
    let html = "";
    visible.forEach((p, idx) => {
      html += productCardHTML(p);
      if (idx === 7 && visible.length >= 8) {
        html += COLD_BANNER_HTML;
      }
    });
    prodGrid.innerHTML = html;

    // Bind inquiry handlers
    prodGrid.querySelectorAll("[data-enquire]").forEach(btn => {
      btn.addEventListener("click", () => openInquiryModal(btn.getAttribute("data-enquire"), false));
    });

    // Pagination bar
    if (showMoreWrap) {
      showMoreWrap.hidden = false;
      const pct = Math.round((visible.length / filtered.length) * 100);
      if (progressFill) progressFill.style.width = `${pct}%`;
      if (showingTxt) showingTxt.textContent = `SHOWING ${visible.length} OF ${filtered.length}`;
      if (showMoreBtn) {
        if (visible.length >= filtered.length) {
          showMoreBtn.hidden = true;
        } else {
          showMoreBtn.hidden = false;
          showMoreBtn.textContent = "Show the rest";
        }
      }
    }
  }

  function selectCategory(catId, scrollToCatalog = true) {
    state.category = catId || "all";
    state.dish = null;
    state.limit = 12;
    renderShelves();
    renderCategoryPills();
    renderCatalog();
    if (scrollToCatalog) {
      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function selectBestsellers() {
    state.category = "all";
    state.dish = null;
    state.bestsellersOnly = true;
    state.limit = 24;
    renderShelves();
    renderCategoryPills();
    renderCatalog();
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function filterByQuery(q, scroll = true) {
    state.query = q || "";
    state.limit = 24;
    renderCatalog();
    if (scroll) {
      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function resetAllFilters() {
    state.category = "all";
    state.dish = null;
    state.bestsellersOnly = false;
    state.priceRange = "all";
    state.query = "";
    state.limit = 12;
    const hInput = document.getElementById("headerSearchInput");
    if (hInput) hInput.value = "";
    document.querySelectorAll("[data-price]").forEach(b => b.classList.toggle("active", b.getAttribute("data-price") === "all"));
    renderShelves();
    renderCategoryPills();
    renderCatalog();
  }

  // Filter drawer + sort + show more + active chip
  if (filterToggleBtn && filterPanel) {
    filterToggleBtn.addEventListener("click", () => {
      const open = filterPanel.hidden;
      filterPanel.hidden = !open;
      filterToggleBtn.setAttribute("aria-expanded", String(open));
    });
  }
  document.querySelectorAll("[data-price]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.priceRange = btn.getAttribute("data-price");
      document.querySelectorAll("[data-price]").forEach(b => b.classList.toggle("active", b === btn));
      renderCatalog();
    });
  });
  document.getElementById("bestsellerOnlyToggle")?.addEventListener("click", e => {
    state.bestsellersOnly = !state.bestsellersOnly;
    e.currentTarget.classList.toggle("active", state.bestsellersOnly);
    renderCategoryPills();
    renderCatalog();
  });
  document.getElementById("clearFiltersBtn")?.addEventListener("click", resetAllFilters);

  sortSelect?.addEventListener("change", () => {
    state.sort = sortSelect.value;
    renderCatalog();
  });

  showMoreBtn?.addEventListener("click", () => {
    state.limit = PRODUCTS.length;
    renderCatalog();
  });

  activeFilterChip?.addEventListener("click", resetAllFilters);
  document.getElementById("seeAllShelfBtn")?.addEventListener("click", e => {
    e.preventDefault();
    resetAllFilters();
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Can't Decide Spinner
  let spinCurrent = PRODUCTS[0];
  function updateSpinDisplay(prod) {
    spinCurrent = prod;
    const img = document.getElementById("spinImg");
    const name = document.getElementById("spinName");
    const wt = document.getElementById("spinWt");
    const price = document.getElementById("spinPrice");
    if (img) { img.src = prod.img; img.alt = prod.name; }
    if (name) name.textContent = prod.name;
    if (wt) wt.textContent = prod.weight;
    if (price) price.textContent = `₹${prod.price}`;
  }

  function triggerSpin() {
    const stage = document.getElementById("spinStage");
    if (!stage) return;
    stage.classList.add("rolling");
    let ticks = 0;
    const iv = setInterval(() => {
      const rand = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
      updateSpinDisplay(rand);
      ticks++;
      if (ticks >= 8) {
        clearInterval(iv);
        stage.classList.remove("rolling");
      }
    }, 80);
  }

  document.getElementById("spinAgainBtn")?.addEventListener("click", triggerSpin);
  document.getElementById("spinMeTag")?.addEventListener("click", triggerSpin);
  document.getElementById("spinAddBtn")?.addEventListener("click", () => {
    openInquiryModal(spinCurrent.id, false);
  });

  // Shop by what's for dinner carousel
  const dinnerRow = document.getElementById("dinnerRow");
  const dinnerCur = document.getElementById("dinnerCur");
  const dinnerTot = document.getElementById("dinnerTot");
  if (dinnerRow) {
    dinnerRow.innerHTML = DISHES.map(d => `
      <button type="button" class="dish-card" data-dish="${d.id}">
        <div class="dish-img"><img src="${d.img}" alt="${d.name}" loading="lazy"></div>
        <h4>${d.name}</h4>
        <small>${d.spices}</small>
      </button>
    `).join("");

    if (dinnerTot) dinnerTot.textContent = DISHES.length;

    dinnerRow.querySelectorAll("[data-dish]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.category = "all";
        state.bestsellersOnly = false;
        state.dish = btn.getAttribute("data-dish");
        state.limit = 24;
        renderShelves();
        renderCategoryPills();
        renderCatalog();
        document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
        const dObj = DISHES.find(x => x.id === state.dish);
        if (dObj) showToast(`Filtered spices for ${dObj.name}`);
      });
    });

    const updateDinnerCounter = () => {
      if (!dinnerCur) return;
      const cardW = 248;
      const idx = Math.min(DISHES.length, Math.max(1, Math.round(dinnerRow.scrollLeft / cardW) + 1));
      dinnerCur.textContent = idx;
    };
    dinnerRow.addEventListener("scroll", () => requestAnimationFrame(updateDinnerCounter));
    document.getElementById("dinnerPrev")?.addEventListener("click", () => {
      dinnerRow.scrollBy({ left: -260, behavior: "smooth" });
    });
    document.getElementById("dinnerNext")?.addEventListener("click", () => {
      dinnerRow.scrollBy({ left: 260, behavior: "smooth" });
    });
  }

  // FAQ Accordion
  document.querySelectorAll(".faq-q").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach(x => x.classList.remove("open"));
      if (!wasOpen) item.classList.add("open");
    });
  });

  // Starter banner buttons
  document.getElementById("starterBestsellersBtn")?.addEventListener("click", e => {
    e.preventDefault();
    selectBestsellers();
  });
  document.getElementById("starterBrowseAllBtn")?.addEventListener("click", e => {
    e.preventDefault();
    resetAllFilters();
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Sync search input if loaded with ?q=
  if (state.query) {
    const hInput = document.getElementById("headerSearchInput");
    if (hInput) hInput.value = state.query;
  }

  window.AmarlalShop = {
    selectCategory,
    selectBestsellers,
    filterByQuery,
    resetAllFilters
  };

  // Initial render
  renderShelves();
  renderCategoryPills();
  renderCatalog();
  updateSpinDisplay(PRODUCTS[4]); // Chorafali or Masala highlight
})();
