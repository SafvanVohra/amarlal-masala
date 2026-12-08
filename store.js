"use strict";
(function () {
  const CATEGORIES = [
    { id: "powders", label: "Powdered spices", short: "Powders", img: "images/img-05.jpg", bg: "#E6D6FF", shelfBg: "#C7DBFF", shelfFoot: "#DCE9FF", tx: "#1B2E8A" },
    { id: "whole", label: "Whole spices", short: "Whole", img: "images/img-04.jpg", bg: "#DCEEFF", shelfBg: "#E3D1FF", shelfFoot: "#EEE3FF", tx: "#4A2090" },
    { id: "masalas", label: "Blended masalas", short: "Masalas", img: "images/img-06.jpg", bg: "#FFE9A8", shelfBg: "#FFE2A6", shelfFoot: "#FFF0CE", tx: "#8A3A00" },
    { id: "ready-to-cook", label: "Ready to cook", short: "Ready to cook", img: "images/img-07.jpg", bg: "#D7F5E3", shelfBg: "#FFE0BA", shelfFoot: "#FFF0DB", tx: "#13543A" },
    { id: "seasonings", label: "Snacks & farsan", short: "Farsan", img: "images/img-03.jpg", bg: "#FFD6D9", shelfBg: "#FFD6EA", shelfFoot: "#FFEAF4", tx: "#8A1D55" },
    { id: "staples", label: "Kitchen staples", short: "Staples", img: "images/img-19.jpg", bg: "#FFE0C2", shelfBg: "#FFD4D0", shelfFoot: "#FFE8E5", tx: "#8A1D1A" }
  ];

  // Realistic Indian / Gujarat retail market prices (INR)
  const PRODUCTS = [
    {
      id: "turmeric-powder",
      name: "Amarlal Turmeric Powder (Haldi)",
      category: "powders",
      weight: "200 G",
      price: 58,
      mrp: 68,
      rating: 4.8,
      reviews: 142,
      img: "images/img-05.jpg",
      bestseller: true,
      dishes: ["dal-sabzi", "dhokla", "winter"],
      desc: "Agmark cool-ground turmeric powder with rich curcumin, bright golden colour, and earthy aroma."
    },
    {
      id: "hot-chili-powder",
      name: "Varun Double Extra Hot Chili Powder",
      category: "powders",
      weight: "500 G",
      price: 165,
      mrp: 190,
      rating: 4.7,
      reviews: 118,
      img: "images/img-06.jpg",
      bestseller: true,
      dishes: ["dal-sabzi", "chaat", "five-min"],
      desc: "Fiery, vibrant red chilli powder ground from stemless sun-dried chillies in Godhra."
    },
    {
      id: "ginger-powder",
      name: "Amarlal Ginger Powder (Sunth)",
      category: "powders",
      weight: "200 G",
      price: 140,
      mrp: 175,
      rating: 4.9,
      reviews: 96,
      img: "images/img-12.webp",
      bestseller: true,
      dishes: ["winter", "dal-sabzi"],
      desc: "Pure sun-dried ginger powder — ideal for winter warming drinks, chai, and traditional sweets."
    },
    {
      id: "winter-combo",
      name: "Winter Combo: Ginger & Pepramool",
      category: "combos",
      weight: "PACK OF 2",
      price: 165,
      mrp: 195,
      rating: 4.9,
      reviews: 84,
      img: "images/img-04.jpg",
      bestseller: true,
      dishes: ["winter"],
      desc: "Bestselling Gujarat winter duo — pure Sunth (Ginger) and Ganthoda (Pepramool) powder."
    },
    {
      id: "chorafali-ready",
      name: "Amarlal Chorafali Ready to Fry",
      category: "seasonings",
      weight: "250 G",
      price: 55,
      mrp: 65,
      rating: 4.8,
      reviews: 164,
      img: "images/img-03.jpg",
      bestseller: true,
      dishes: ["chaat", "festive"],
      desc: "Authentic Gujarati festive Chorafali strips — puffs up crisp and airy in seconds."
    },
    {
      id: "gota-mix",
      name: "Amarlal Methi Gota Mix",
      category: "ready-to-cook",
      weight: "500 G",
      price: 85,
      mrp: 99,
      rating: 4.6,
      reviews: 73,
      img: "images/img-07.jpg",
      bestseller: false,
      dishes: ["dhokla", "five-min", "chaat"],
      desc: "Just add water and fry golden, spongy Gujarati methi gota for monsoon evenings."
    },
    {
      id: "bhajiya-mix",
      name: "Amarlal Special Bhajiya Mix",
      category: "ready-to-cook",
      weight: "500 G",
      price: 80,
      mrp: 95,
      rating: 4.7,
      reviews: 68,
      img: "images/img-33.jpg",
      bestseller: false,
      dishes: ["dhokla", "chaat", "five-min"],
      desc: "Classic Gujarati bhajiya flour blend — light, crisp batter ready for potato, chilli, or onion pakodas."
    },
    {
      id: "khichiya-papad",
      name: "Amarlal Khichiya Rice Papad (Pack of 5)",
      category: "staples",
      weight: "PACK OF 5",
      price: 45,
      mrp: 55,
      rating: 4.7,
      reviews: 109,
      img: "images/img-09.jpg",
      bestseller: true,
      dishes: ["chaat", "five-min"],
      desc: "Light, airy, jeera-kissed rice khichiya papads ready to roast or fry."
    },
    {
      id: "masala-papad",
      name: "Amarlal Premium Masala Papad",
      category: "staples",
      weight: "200 G",
      price: 55,
      mrp: 65,
      rating: 4.5,
      reviews: 57,
      img: "images/img-10.jpg",
      bestseller: false,
      dishes: ["chaat", "dal-sabzi"],
      desc: "Crispy urad-black pepper papads rolled fresh for everyday thalis and starter platters."
    },
    {
      id: "gold-besan",
      name: "Amarlal Gold Besan (Gram Flour)",
      category: "staples",
      weight: "500 G",
      price: 60,
      mrp: 72,
      rating: 4.8,
      reviews: 94,
      img: "images/img-19.jpg",
      bestseller: true,
      dishes: ["dhokla", "dal-sabzi", "five-min"],
      desc: "Fine-milled 100% chana dal Gold Besan for smooth kadhi, khaman, sev, and crisp farsan."
    },
    {
      id: "soya-chunks-100",
      name: "SoyaKesar Pure Soya Chunks",
      category: "ready-to-cook",
      weight: "100 G",
      price: 25,
      mrp: 30,
      rating: 4.6,
      reviews: 62,
      img: "images/img-11.jpg",
      bestseller: true,
      dishes: ["five-min", "dal-sabzi"],
      desc: "100% pure protein-rich soya nuggets — just soak, squeeze, and toss into pulao or curry."
    },
    {
      id: "soya-chunks-mini",
      name: "SoyaKesar Mini Soya Chunks",
      category: "ready-to-cook",
      weight: "50 G",
      price: 10,
      mrp: 12,
      rating: 4.4,
      reviews: 39,
      img: "images/img-08.jpg",
      bestseller: false,
      dishes: ["five-min"],
      desc: "Handy ₹10 single-meal soya chunks pouch for quick weekday tiffins and fried rice."
    },
    {
      id: "pepramool-powder",
      name: "Amarlal Pepramool (Ganthoda) Powder",
      category: "powders",
      weight: "100 G",
      price: 85,
      mrp: 100,
      rating: 4.8,
      reviews: 51,
      img: "images/img-04.jpg",
      bestseller: false,
      dishes: ["winter"],
      desc: "Traditional Gujarati ganthoda root powder for raab, kadha, and soothing winter warmth."
    },
    {
      id: "dhana-jeera",
      name: "Amarlal Dhana-Jeera Blend",
      category: "masalas",
      weight: "200 G",
      price: 70,
      mrp: 85,
      rating: 4.7,
      reviews: 88,
      img: "images/img-05.jpg",
      bestseller: true,
      dishes: ["dal-sabzi", "dhokla"],
      desc: "Balanced cool-ground coriander and cumin powder — the backbone of everyday Gujarati sabzi."
    },
    {
      id: "kashmiri-chilli",
      name: "Amarlal Kashmiri Lal Mirch Powder",
      category: "powders",
      weight: "200 G",
      price: 115,
      mrp: 135,
      rating: 4.7,
      reviews: 77,
      img: "images/img-06.jpg",
      bestseller: false,
      dishes: ["dal-sabzi", "five-min"],
      desc: "Mild heat with deep crimson restaurant-style colour for gravies, paneer, and tadka."
    },
    {
      id: "garam-masala",
      name: "Amarlal Royal Garam Masala",
      category: "masalas",
      weight: "100 G",
      price: 75,
      mrp: 90,
      rating: 4.8,
      reviews: 112,
      img: "images/img-35.jpg",
      bestseller: true,
      dishes: ["dal-sabzi", "five-min"],
      desc: "Slow-roasted whole spices ground cold in small batches for rich, lingering warmth."
    },
    {
      id: "chai-masala",
      name: "Godhra Special Chai Masala",
      category: "masalas",
      weight: "100 G",
      price: 75,
      mrp: 90,
      rating: 4.9,
      reviews: 134,
      img: "images/img-34.jpg",
      bestseller: true,
      dishes: ["winter", "festive"],
      desc: "Cardamom, sunth, clove, and black pepper — just a pinch elevates morning adrak chai."
    },
    {
      id: "khaman-mix",
      name: "Instant Khaman Dhokla Mix",
      category: "ready-to-cook",
      weight: "400 G",
      price: 75,
      mrp: 90,
      rating: 4.6,
      reviews: 69,
      img: "images/img-37.jpg",
      bestseller: false,
      dishes: ["dhokla", "five-min"],
      desc: "Fluffy, tangy-sweet Surti style khaman ready in 15 minutes from pan to plate."
    },
    {
      id: "mathia-festive",
      name: "Amarlal Festive Mathia Mix",
      category: "seasonings",
      weight: "500 G",
      price: 115,
      mrp: 135,
      rating: 4.8,
      reviews: 91,
      img: "images/img-36.jpg",
      bestseller: false,
      dishes: ["festive", "chaat"],
      desc: "Diwali favourite — spiced moth-flour blend for crisp, melt-in-mouth traditional mathia."
    },
    {
      id: "whole-jeera",
      name: "Unjha Bold Whole Jeera (Cumin)",
      category: "whole",
      weight: "200 G",
      price: 95,
      mrp: 115,
      rating: 4.7,
      reviews: 64,
      img: "images/img-10.jpg",
      bestseller: false,
      dishes: ["dal-sabzi", "dhokla"],
      desc: "Machine-cleaned, bold aromatic cumin seeds for sizzling daily tadka."
    },
    {
      id: "black-pepper-whole",
      name: "Whole Kali Mirch (Black Pepper)",
      category: "whole",
      weight: "100 G",
      price: 105,
      mrp: 125,
      rating: 4.6,
      reviews: 43,
      img: "images/img-09.jpg",
      bestseller: false,
      dishes: ["winter", "festive"],
      desc: "Plump, oil-rich black peppercorns packed fresh for mills, kadha, and marinades."
    },
    {
      id: "green-cardamom",
      name: "Aromatic Whole Green Elaichi",
      category: "whole",
      weight: "50 G",
      price: 145,
      mrp: 170,
      rating: 4.8,
      reviews: 52,
      img: "images/img-04.jpg",
      bestseller: false,
      dishes: ["winter", "festive"],
      desc: "8mm bold green cardamom pods bursting with sweet essential oils for kheer and chai."
    },
    {
      id: "ajwain-whole",
      name: "Cleaned Whole Ajwain (Carom)",
      category: "whole",
      weight: "100 G",
      price: 45,
      mrp: 55,
      rating: 4.5,
      reviews: 38,
      img: "images/img-03.jpg",
      bestseller: false,
      dishes: ["dhokla", "chaat"],
      desc: "Dust-free carom seeds essential for fafda, bhajiya batter, and everyday parathas."
    },
    {
      id: "chaat-masala",
      name: "Tangy Street-Style Chaat Masala",
      category: "seasonings",
      weight: "100 G",
      price: 55,
      mrp: 65,
      rating: 4.7,
      reviews: 81,
      img: "images/img-15.jpg",
      bestseller: false,
      dishes: ["chaat", "festive"],
      desc: "Zesty amchur, kala namak, and roasted cumin blend for fruit bowls, chorafali, and chaat."
    },
    {
      id: "kitchen-king",
      name: "Amarlal Kitchen King Masala",
      category: "masalas",
      weight: "100 G",
      price: 68,
      mrp: 80,
      rating: 4.6,
      reviews: 66,
      img: "images/img-35.jpg",
      bestseller: false,
      dishes: ["dal-sabzi", "five-min"],
      desc: "All-rounder curry masala for paneer, chole, and weekend sabzis."
    },
    {
      id: "gujarati-starter-combo",
      name: "Godhra Kitchen Essentials Combo (Pack of 5)",
      category: "combos",
      weight: "PACK OF 5",
      price: 295,
      mrp: 360,
      rating: 4.9,
      reviews: 127,
      img: "images/img-38.jpg",
      bestseller: true,
      dishes: ["dal-sabzi", "dhokla", "festive"],
      desc: "Haldi, Extra Hot Mirchi, Gold Besan, Chorafali, and Khichiya Papad — one box, zero guesswork."
    }
  ];

  const DISHES = [
    { id: "dhokla", name: "Dhokla & farsan", spices: "BESAN · GOTA MIX · KHAMAN", img: "images/img-14.jpg" },
    { id: "chaat", name: "Chaat & snacks", spices: "CHORAFALI · CHAAT MASALA · PAPAD", img: "images/img-15.jpg" },
    { id: "five-min", name: "Five-minute dinners", spices: "SOYA CHUNKS · BHAJIYA · KITCHEN KING", img: "images/img-11.jpg" },
    { id: "dal-sabzi", name: "Everyday dal & sabzi", spices: "TURMERIC · CHILLI · DHANA-JEERA", img: "images/img-05.jpg" },
    { id: "winter", name: "Winter warmers", spices: "GINGER POWDER · PEPRAMOOL · CHAI", img: "images/img-04.jpg" },
    { id: "festive", name: "Festive & vrat", spices: "MATHIA · CHORAFALI · ELAICHI", img: "images/img-36.jpg" }
  ];

  const WHATSAPP_NUMBER = "919825019920";

  function getProduct(id) {
    return PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
  }

  function showToast(msg) {
    let el = document.getElementById("amToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "amToast";
      el.className = "am-toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function ensureInquiryModalDOM() {
    if (document.getElementById("inqModalBg")) return;
    const html = `
      <div class="inq-modal-bg" id="inqModalBg" hidden>
        <div class="inq-modal" role="dialog" aria-modal="true" aria-label="Product and Bulk Order Inquiry">
          <button type="button" class="cd-close" id="inqCloseBtn" aria-label="Close">×</button>
          <span class="mono" style="color:#E24407;font-size:9.5px">AMARLAL MASALA · GODHRA, GUJARAT</span>
          <h3 id="inqHeading">Send Product Inquiry</h3>
          <div class="inq-prod-box" id="inqProdBox">
            <img id="inqProdImg" src="images/img-05.jpg" alt="">
            <div>
              <strong id="inqProdName">Amarlal Turmeric Powder (Haldi)</strong>
              <small id="inqProdMeta">200 G · MRP ₹58 (Gujarat Retail &amp; Wholesale)</small>
            </div>
          </div>

          <div class="inq-type-tabs">
            <button type="button" class="inq-type-btn active" data-inq-mode="Retail Pack Inquiry">Retail Pack Inquiry</button>
            <button type="button" class="inq-type-btn" data-inq-mode="Bulk / Wholesale Order">Bulk / Wholesale (5kg–25kg+)</button>
          </div>

          <form id="inqForm">
            <div class="inq-row2">
              <div class="inq-field">
                <label for="inqProductSelect">Product</label>
                <select id="inqProductSelect"></select>
              </div>
              <div class="inq-field">
                <label for="inqPackSize">Pack / Quantity</label>
                <select id="inqPackSize">
                  <option value="Standard Retail Pack (1–5 pcs)">Standard Pack (1–5 pcs)</option>
                  <option value="Family Carton (10–25 pcs)">Family / Kirana Box (10–25 pcs)</option>
                  <option value="5 kg Bulk Pack">5 kg Bulk Pack</option>
                  <option value="10 kg Bulk Pack">10 kg Bulk Pack</option>
                  <option value="25 kg Wholesale Sack">25 kg+ Wholesale Sack</option>
                </select>
              </div>
            </div>
            <div class="inq-row2">
              <div class="inq-field">
                <label for="inqName">Your Name / Shop Name *</label>
                <input type="text" id="inqName" placeholder="e.g. Patel Kirana / Meera" required>
              </div>
              <div class="inq-field">
                <label for="inqPhone">Phone / WhatsApp *</label>
                <input type="tel" id="inqPhone" placeholder="+91 98XXX XXXXX" required>
              </div>
            </div>
            <div class="inq-field">
              <label for="inqCity">City / Delivery Town</label>
              <input type="text" id="inqCity" placeholder="e.g. Godhra, Vadodara, Ahmedabad, Surat">
            </div>
            <div class="inq-field">
              <label for="inqNotes">Notes / Custom Mix Requirements</label>
              <textarea id="inqNotes" rows="2" placeholder="Any specific pack weights, monthly supply, or festive hamper request..."></textarea>
            </div>
            <div class="inq-actions">
              <button type="submit" class="inq-submit-btn">Submit Inquiry →</button>
              <a class="inq-wa-btn" id="inqWaLink" href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" rel="noopener">WhatsApp Quote ↗</a>
            </div>
          </form>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", html);

    const bg = document.getElementById("inqModalBg");
    const select = document.getElementById("inqProductSelect");
    select.innerHTML = `<option value="mixed-bulk">Mixed Bulk / Multiple Spices</option>` +
      PRODUCTS.map(p => `<option value="${p.id}">${p.name} (${p.weight} · ₹${p.price})</option>`).join("");

    let mode = "Retail Pack Inquiry";
    bg.querySelectorAll("[data-inq-mode]").forEach(btn => {
      btn.addEventListener("click", () => {
        mode = btn.getAttribute("data-inq-mode");
        bg.querySelectorAll("[data-inq-mode]").forEach(b => b.classList.toggle("active", b === btn));
        const packSel = document.getElementById("inqPackSize");
        if (mode.includes("Bulk") && packSel) packSel.value = "25 kg Wholesale Sack";
        updateModalProductDisplay();
      });
    });

    function updateModalProductDisplay() {
      const val = select.value;
      const box = document.getElementById("inqProdBox");
      const img = document.getElementById("inqProdImg");
      const nameEl = document.getElementById("inqProdName");
      const metaEl = document.getElementById("inqProdMeta");
      const waLink = document.getElementById("inqWaLink");
      const packVal = document.getElementById("inqPackSize").value;

      if (val === "mixed-bulk") {
        img.src = "images/img-35.jpg";
        nameEl.textContent = "Mixed Wholesale / Bulk Spice Order";
        metaEl.textContent = "5 kg, 10 kg & 25 kg sacks · Direct Godhra Mill Rates";
        if (waLink) {
          waLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Namaste Amarlal Masala! I want a ${mode} quote for Mixed Bulk Spices (${packVal}).`)}`;
        }
      } else {
        const p = getProduct(val);
        img.src = p.img;
        nameEl.textContent = p.name;
        metaEl.textContent = `${p.weight} · Market Price ₹${p.price} (Wholesale rates on bulk)`;
        if (waLink) {
          waLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Namaste Amarlal Masala! I want a ${mode} for: ${p.name} (${p.weight}, ₹${p.price}) — ${packVal}.`)}`;
        }
      }
      if (box) box.style.display = "flex";
    }

    select.addEventListener("change", updateModalProductDisplay);
    document.getElementById("inqPackSize").addEventListener("change", updateModalProductDisplay);
    document.getElementById("inqCloseBtn").addEventListener("click", () => { bg.hidden = true; });
    bg.addEventListener("click", e => { if (e.target === bg) bg.hidden = true; });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !bg.hidden) bg.hidden = true; });

    document.getElementById("inqForm").addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("inqName").value.trim();
      const phone = document.getElementById("inqPhone").value.trim();
      if (!name || !phone) {
        showToast("Please enter your name and WhatsApp/phone number");
        return;
      }
      const pName = select.value === "mixed-bulk" ? "Mixed Bulk Spices" : getProduct(select.value).name;
      const pack = document.getElementById("inqPackSize").value;
      bg.hidden = true;
      e.target.reset();
      showToast(`Inquiry sent for ${pName} (${pack})! Our Godhra desk will call you shortly.`);
    });

    bg._refresh = updateModalProductDisplay;
  }

  function openInquiryModal(productId = null, isBulk = false) {
    ensureInquiryModalDOM();
    const bg = document.getElementById("inqModalBg");
    const select = document.getElementById("inqProductSelect");
    const heading = document.getElementById("inqHeading");
    const packSel = document.getElementById("inqPackSize");

    if (productId && PRODUCTS.some(p => p.id === productId)) {
      select.value = productId;
    } else if (isBulk) {
      select.value = "mixed-bulk";
    } else {
      select.value = PRODUCTS[0].id;
    }

    bg.querySelectorAll("[data-inq-mode]").forEach(btn => {
      const m = btn.getAttribute("data-inq-mode");
      btn.classList.toggle("active", isBulk ? m.includes("Bulk") : !m.includes("Bulk"));
    });
    if (heading) heading.textContent = isBulk ? "Bulk & Wholesale Inquiry" : "Send Product Inquiry";
    if (packSel) packSel.value = isBulk ? "25 kg Wholesale Sack" : "Standard Retail Pack (1–5 pcs)";

    bg._refresh();
    bg.hidden = false;
  }

  function upgradeHeaderIconsAndButtons() {
    // Clean SVG for search box
    document.querySelectorAll(".search-box .s-ico").forEach(el => {
      el.innerHTML = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>`;
    });

    // Replace old account emoji button with crisp phone/WhatsApp quick contact button
    document.querySelectorAll("[data-open-account]").forEach(btn => {
      btn.setAttribute("aria-label", "Contact Godhra Desk");
      btn.setAttribute("title", "Contact & Direct Lines");
      btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
      btn.addEventListener("click", e => {
        e.preventDefault();
        window.location.href = "contact.html#pick-line";
      });
    });

    // Inquiry modal trigger buttons
    document.querySelectorAll("[data-open-inquiry]").forEach(btn => {
      btn.className = "inq-pill-btn";
      btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span>Inquiry</span>`;
      btn.addEventListener("click", e => {
        e.preventDefault();
        openInquiryModal(null, false);
      });
    });
  }

  function initHeaderInteractions() {
    ensureInquiryModalDOM();
    upgradeHeaderIconsAndButtons();

    // Home header turns warm white/cream when scrolled
    const homeHeader = document.querySelector("header.home-header");
    if (homeHeader) {
      const syncScroll = () => homeHeader.classList.toggle("scrolled", window.scrollY > 40);
      window.addEventListener("scroll", syncScroll, { passive: true });
      syncScroll();
    }

    // Mobile Slide-Out Drawer ("Hello, hungry.")
    function initMobileDrawer() {
      if (document.getElementById("mobDrawer")) return;
      const curFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
      const drawerCats = [
        { label: "Bestsellers", href: "shop.html?filter=bestsellers", img: "images/img-05.jpg", bg: "#FFF3C4", cat: null, best: true },
        { label: "Combos", href: "shop.html?cat=combos", img: "images/img-38.jpg", bg: "#FBE0E6", cat: "combos" },
        { label: "Whole spices", href: "shop.html?cat=whole", img: "images/img-04.jpg", bg: "#DCF5EA", cat: "whole" },
        { label: "Powdered spices", href: "shop.html?cat=powders", img: "images/img-05.jpg", bg: "#DCEEFF", cat: "powders" },
        { label: "Blended masalas", href: "shop.html?cat=masalas", img: "images/img-35.jpg", bg: "#FFF3C4", cat: "masalas" },
        { label: "Ready to cook", href: "shop.html?cat=ready-to-cook", img: "images/img-07.jpg", bg: "#FBE0E6", cat: "ready-to-cook" },
        { label: "Snacks & farsan", href: "shop.html?cat=seasonings", img: "images/img-03.jpg", bg: "#DCF5EA", cat: "seasonings" },
        { label: "Kitchen staples", href: "shop.html?cat=staples", img: "images/img-19.jpg", bg: "#DCEEFF", cat: "staples" }
      ];

      const html = `
        <div class="mob-backdrop" id="mobBackdrop" hidden></div>
        <aside class="mob-drawer" id="mobDrawer" hidden aria-label="Mobile navigation">
          <div class="mob-head">
            <span>Hello, hungry.</span>
            <button type="button" class="mob-close" id="mobCloseBtn" aria-label="Close menu">×</button>
          </div>
          <div class="mob-body">
            <div class="mob-item">
              <a class="mob-link ${curFile === "index.html" || curFile === "" ? "is-cur" : ""}" href="index.html"><span>Home</span><span>→</span></a>
            </div>
            <div class="mob-item">
              <button type="button" class="mob-acc-btn ${curFile === "shop.html" ? "is-cur open" : ""}" id="mobShopToggle" aria-expanded="${curFile === "shop.html" ? "true" : "false"}">
                <span>Products</span><span class="mob-chev">${curFile === "shop.html" ? "⌃" : "⌄"}</span>
              </button>
              <div class="mob-shop-sub" id="mobShopSub" ${curFile === "shop.html" ? "" : "hidden"}>
                <div class="mob-cat-grid">
                  ${drawerCats.map(c => `
                    <a class="mob-cat-pill" href="${c.href}" style="--mc:${c.bg}" ${c.cat ? `data-mob-cat="${c.cat}"` : ""} ${c.best ? `data-mob-best="1"` : ""}>
                      <span>${c.label}</span>
                      <img src="${c.img}" alt="${c.label}">
                    </a>
                  `).join("")}
                </div>
                <a class="mob-view-all" href="shop.html">View all products →</a>
              </div>
            </div>
            <div class="mob-item">
              <a class="mob-link ${curFile === "story.html" ? "is-cur" : ""}" href="story.html"><span>Our story</span><span>→</span></a>
            </div>
            <div class="mob-item">
              <a class="mob-link ${curFile === "wellness.html" ? "is-cur" : ""}" href="wellness.html"><span>Amarlal Wellness</span><span>→</span></a>
            </div>
            <div class="mob-item">
              <a class="mob-link ${curFile === "recipes.html" ? "is-cur" : ""}" href="recipes.html"><span>Recipes &amp; notes</span><span>→</span></a>
            </div>
            <div class="mob-item" style="border-bottom:0">
              <a class="mob-link ${curFile === "contact.html" ? "is-cur" : ""}" href="contact.html"><span>Contact us</span><span>→</span></a>
            </div>
          </div>
          <div class="mob-foot">
            <a href="https://wa.me/${WHATSAPP_NUMBER}?text=Namaste%20Amarlal%20Masala!" target="_blank" rel="noopener">NEED A HAND? WHATSAPP US. A REAL PERSON REPLIES.</a>
          </div>
        </aside>
      `;
      document.body.insertAdjacentHTML("beforeend", html);

      const drawer = document.getElementById("mobDrawer");
      const backdrop = document.getElementById("mobBackdrop");
      const shopToggle = document.getElementById("mobShopToggle");
      const shopSub = document.getElementById("mobShopSub");

      const openDrawer = () => {
        backdrop.hidden = false;
        drawer.hidden = false;
        requestAnimationFrame(() => drawer.classList.add("open"));
        document.body.style.overflow = "hidden";
      };
      const closeDrawer = () => {
        drawer.classList.remove("open");
        backdrop.hidden = true;
        document.body.style.overflow = "";
        setTimeout(() => { if (!drawer.classList.contains("open")) drawer.hidden = true; }, 240);
      };

      document.querySelectorAll(".mobile-menu-btn").forEach(btn => {
        btn.removeAttribute("onclick");
        btn.addEventListener("click", e => {
          e.preventDefault();
          openDrawer();
        });
      });
      document.getElementById("mobCloseBtn")?.addEventListener("click", closeDrawer);
      backdrop?.addEventListener("click", closeDrawer);
      document.addEventListener("keydown", e => { if (e.key === "Escape" && !drawer.hidden) closeDrawer(); });

      shopToggle?.addEventListener("click", () => {
        const isOpen = !shopSub.hidden;
        shopSub.hidden = isOpen;
        shopToggle.classList.toggle("open", !isOpen);
        shopToggle.setAttribute("aria-expanded", String(!isOpen));
        const ch = shopToggle.querySelector(".mob-chev");
        if (ch) ch.textContent = isOpen ? "⌄" : "⌃";
      });

      drawer.querySelectorAll("[data-mob-cat]").forEach(link => {
        link.addEventListener("click", e => {
          if (window.AmarlalShop && typeof window.AmarlalShop.selectCategory === "function") {
            e.preventDefault();
            window.AmarlalShop.selectCategory(link.getAttribute("data-mob-cat"), true);
            closeDrawer();
          }
        });
      });
      drawer.querySelectorAll("[data-mob-best]").forEach(link => {
        link.addEventListener("click", e => {
          if (window.AmarlalShop && typeof window.AmarlalShop.selectBestsellers === "function") {
            e.preventDefault();
            window.AmarlalShop.selectBestsellers();
            closeDrawer();
          }
        });
      });
    }
    initMobileDrawer();

    // Mega menu
    const shopBtn = document.getElementById("shopMenuBtn");
    const megaMenu = document.getElementById("megaMenu");
    const megaBackdrop = document.getElementById("megaBackdrop");
    if (shopBtn && megaMenu && megaBackdrop) {
      const grid = megaMenu.querySelector(".mega-grid");
      if (grid && !grid.children.length) {
        grid.innerHTML = CATEGORIES.map(c => {
          const count = PRODUCTS.filter(p => p.category === c.id).length;
          return `
            <a class="mega-card" href="shop.html?cat=${c.id}" data-mega-cat="${c.id}">
              <div class="mega-thumb" style="--mc:${c.bg}"><img src="${c.img}" alt="${c.label}" loading="lazy"></div>
              <strong>${c.label} <em>→</em></strong>
              <small>${count} PRODUCTS</small>
            </a>
          `;
        }).join("");
      }

      const openMega = () => {
        megaMenu.hidden = false;
        megaBackdrop.hidden = false;
        shopBtn.setAttribute("aria-expanded", "true");
      };
      const closeMega = () => {
        megaMenu.hidden = true;
        megaBackdrop.hidden = true;
        shopBtn.setAttribute("aria-expanded", "false");
      };

      shopBtn.addEventListener("click", e => {
        e.preventDefault();
        megaMenu.hidden ? openMega() : closeMega();
      });
      megaBackdrop.addEventListener("click", closeMega);
      document.addEventListener("keydown", e => {
        if (e.key === "Escape") closeMega();
      });

      megaMenu.querySelectorAll("[data-mega-cat]").forEach(link => {
        link.addEventListener("click", e => {
          if (window.AmarlalShop && typeof window.AmarlalShop.selectCategory === "function") {
            e.preventDefault();
            window.AmarlalShop.selectCategory(link.getAttribute("data-mega-cat"), true);
            closeMega();
          }
        });
      });
      megaMenu.querySelectorAll("[data-mega-bestseller]").forEach(link => {
        link.addEventListener("click", e => {
          if (window.AmarlalShop && typeof window.AmarlalShop.selectBestsellers === "function") {
            e.preventDefault();
            window.AmarlalShop.selectBestsellers();
            closeMega();
          }
        });
      });
    }

    // Header Search Box
    const searchInput = document.getElementById("headerSearchInput");
    const searchResults = document.getElementById("headerSearchResults");
    if (searchInput && searchResults) {
      const renderSearch = q => {
        const term = q.trim().toLowerCase();
        if (!term) { searchResults.hidden = true; return; }
        const matches = PRODUCTS.filter(p =>
          p.name.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term) ||
          p.desc.toLowerCase().includes(term)
        ).slice(0, 6);
        searchResults.hidden = false;
        if (!matches.length) {
          searchResults.innerHTML = `<div class="sr-empty">No spices matching “${q}”. <a href="shop.html" style="color:#E24407;font-weight:700">Browse all →</a></div>`;
          return;
        }
        searchResults.innerHTML = matches.map(p => `
          <div class="sr-item" data-sr-id="${p.id}">
            <img src="${p.img}" alt="${p.name}">
            <div class="sr-info">
              <strong>${p.name}</strong>
              <small>${p.weight} · ★ ${p.rating}</small>
            </div>
            <span class="sr-price">₹${p.price}</span>
          </div>
        `).join("");

        searchResults.querySelectorAll("[data-sr-id]").forEach(el => {
          el.addEventListener("click", () => {
            const id = el.getAttribute("data-sr-id");
            searchResults.hidden = true;
            if (window.AmarlalShop && typeof window.AmarlalShop.filterByQuery === "function") {
              window.AmarlalShop.filterByQuery(getProduct(id).name);
            } else {
              window.location.href = `shop.html?q=${encodeURIComponent(getProduct(id).name)}`;
            }
          });
        });
      };

      searchInput.addEventListener("input", () => {
        renderSearch(searchInput.value);
        if (window.AmarlalShop && typeof window.AmarlalShop.filterByQuery === "function") {
          window.AmarlalShop.filterByQuery(searchInput.value, false);
        }
      });
      searchInput.addEventListener("keydown", e => {
        if (e.key === "Enter" && searchInput.value.trim()) {
          e.preventDefault();
          searchResults.hidden = true;
          if (window.AmarlalShop && typeof window.AmarlalShop.filterByQuery === "function") {
            window.AmarlalShop.filterByQuery(searchInput.value, true);
          } else {
            window.location.href = `shop.html?q=${encodeURIComponent(searchInput.value.trim())}`;
          }
        }
      });
      document.addEventListener("click", e => {
        if (!e.target.closest(".search-box")) searchResults.hidden = true;
      });
    }

    // Wire inline Bulk Order forms (present on shop.html & index.html)
    document.querySelectorAll(".bulk-quick-form").forEach(form => {
      form.addEventListener("submit", e => {
        e.preventDefault();
        const biz = form.querySelector("[name='biz']")?.value.trim();
        const phone = form.querySelector("[name='phone']")?.value.trim();
        const item = form.querySelector("[name='item']")?.value || "Mixed Spices";
        const weight = form.querySelector("[name='weight']")?.value || "25 kg+";
        if (!biz || !phone) {
          showToast("Please enter your name/business and phone number");
          return;
        }
        form.reset();
        showToast(`Bulk quote request received for ${item} (${weight})! Godhra desk will contact you.`);
      });
    });

    // Newsletter forms
    document.querySelectorAll(".nl button").forEach(btn => {
      btn.addEventListener("click", e => {
        e.preventDefault();
        const input = btn.parentElement.querySelector("input");
        const email = input ? input.value.trim() : "";
        if (!email || !email.includes("@")) {
          showToast("Please enter a valid email address");
          return;
        }
        if (input) input.value = "";
        showToast("Subscribed to The Sunday Masala Note!");
      });
    });
  }

  window.AmarlalStore = {
    CATEGORIES,
    PRODUCTS,
    DISHES,
    getProduct,
    openInquiryModal,
    showToast,
    initHeaderInteractions
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHeaderInteractions);
  } else {
    initHeaderInteractions();
  }
})();
