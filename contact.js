"use strict";
(function () {
  const { showToast } = window.AmarlalStore;

  // 1. Scroll-triggered V-Opening Zipper from Hero (y=80%) into Purple "Pick a line."
  const zipZone = document.getElementById("zipRevealZone");
  const zipSticky = document.getElementById("zipSticky");
  const zipHeroCurtain = document.getElementById("zipHeroCurtain");
  const zipBotCurtain = document.getElementById("zipBotCurtain");
  const zipSvg = document.getElementById("zipSvg");
  const zipTrackBg = document.getElementById("zipTrackBg");
  const zipTrackTeeth = document.getElementById("zipTrackTeeth");
  const zipTopTeeth = document.getElementById("zipTopTeeth");
  const zipBotTeeth = document.getElementById("zipBotTeeth");
  const zipPullBtn = document.getElementById("zipPullBtn");
  const zipHintTag = document.getElementById("zipHintTag");

  function renderZipper(p) {
    if (window.innerWidth <= 960) return;
    const progress = Math.max(0, Math.min(1, p));
    const zipPct = 6 + progress * 98; // 6% -> 104%
    const zipY = 80 - Math.max(0, (progress - 0.65) / 0.35) * 30; // stays at 80%, gently lifts at very end
    const topLeftPct = progress <= 0.01 ? 80 : Math.max(-15, 80 - Math.pow(progress, 0.8) * 115);
    const botLeftPct = progress <= 0.01 ? 80 : Math.min(115, 80 + Math.pow(progress, 0.8) * 45);
    const rightTopPct = progress > 0.65 ? Math.max(-15, 80 - ((progress - 0.65) / 0.35) * 95) : 80;
    const rightBotPct = progress > 0.65 ? Math.min(115, 80 + ((progress - 0.65) / 0.35) * 35) : 80;

    if (zipHeroCurtain) {
      zipHeroCurtain.style.clipPath = `polygon(0 0, 100% 0, 100% ${rightTopPct.toFixed(1)}%, ${Math.min(100, zipPct).toFixed(1)}% ${zipY.toFixed(1)}%, 0 ${topLeftPct.toFixed(1)}%)`;
      zipHeroCurtain.style.opacity = progress >= 0.96 ? "0" : "1";
    }
    if (zipBotCurtain) {
      zipBotCurtain.style.clipPath = `polygon(0 ${botLeftPct.toFixed(1)}%, ${Math.min(100, zipPct).toFixed(1)}% ${zipY.toFixed(1)}%, 100% ${rightBotPct.toFixed(1)}%, 100% 100%, 0 100%)`;
      zipBotCurtain.style.opacity = progress >= 0.96 ? "0" : "1";
    }

    const zipX = Math.min(1200, (zipPct / 100) * 1200).toFixed(1);
    const svgZipY = ((zipY / 100) * 600).toFixed(1);
    const svgTopY = ((Math.max(0, topLeftPct) / 100) * 600).toFixed(1);
    const svgBotY = ((Math.min(100, botLeftPct) / 100) * 600).toFixed(1);

    if (zipTrackBg) {
      zipTrackBg.setAttribute("x1", zipX);
      zipTrackBg.setAttribute("y1", svgZipY);
      zipTrackBg.setAttribute("y2", ((rightTopPct / 100) * 600).toFixed(1));
    }
    if (zipTrackTeeth) {
      zipTrackTeeth.setAttribute("x1", zipX);
      zipTrackTeeth.setAttribute("y1", svgZipY);
      zipTrackTeeth.setAttribute("y2", ((rightTopPct / 100) * 600).toFixed(1));
    }
    if (zipTopTeeth) {
      zipTopTeeth.setAttribute("y1", svgTopY);
      zipTopTeeth.setAttribute("x2", zipX);
      zipTopTeeth.setAttribute("y2", svgZipY);
      zipTopTeeth.style.opacity = progress > 0.01 ? "1" : "0";
    }
    if (zipBotTeeth) {
      zipBotTeeth.setAttribute("y1", svgBotY);
      zipBotTeeth.setAttribute("x2", zipX);
      zipBotTeeth.setAttribute("y2", svgZipY);
      zipBotTeeth.style.opacity = progress > 0.01 ? "1" : "0";
    }
    if (zipPullBtn) {
      zipPullBtn.style.left = `${zipPct.toFixed(2)}%`;
      zipPullBtn.style.top = `${zipY.toFixed(2)}%`;
      zipPullBtn.style.opacity = progress >= 0.95 ? "0" : "1";
    }
    if (zipHintTag) {
      zipHintTag.style.opacity = progress > 0.04 ? "0" : "1";
      zipHintTag.style.pointerEvents = progress > 0.04 ? "none" : "auto";
    }
    if (zipSvg) {
      zipSvg.style.opacity = progress >= 0.96 ? "0" : "1";
    }
  }

  function updateZipOnScroll() {
    if (!zipZone || !zipSticky) return;
    const rect = zipZone.getBoundingClientRect();
    const stickyTop = 68;
    const travel = Math.max(1, zipZone.offsetHeight - zipSticky.offsetHeight);
    const p = (stickyTop - rect.top) / travel;
    renderZipper(p);
  }

  window.addEventListener("scroll", () => requestAnimationFrame(updateZipOnScroll), { passive: true });
  window.addEventListener("resize", () => requestAnimationFrame(updateZipOnScroll));
  updateZipOnScroll();

  function scrollToUnzip() {
    if (!zipZone || !zipSticky) return;
    const targetY = window.scrollY + zipZone.getBoundingClientRect().top - 68 + (zipZone.offsetHeight - zipSticky.offsetHeight);
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }
  zipPullBtn?.addEventListener("click", scrollToUnzip);
  zipHintTag?.addEventListener("click", scrollToUnzip);

  // 2. Write to us Form & Topic Tabs
  let activeTopic = "Order help";
  document.querySelectorAll("[data-topic]").forEach(btn => {
    btn.addEventListener("click", () => {
      activeTopic = btn.getAttribute("data-topic");
      document.querySelectorAll("[data-topic]").forEach(b => b.classList.toggle("active", b === btn));
    });
  });

  document.getElementById("contactForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("cfName")?.value.trim();
    const contact = document.getElementById("cfContact")?.value.trim();
    const msg = document.getElementById("cfMsg")?.value.trim();
    if (!name || !contact || !msg) {
      showToast("Please fill in your name, email/phone, and message");
      return;
    }
    e.target.reset();
    showToast(`Message sent to our ${activeTopic} desk in Godhra!`);
  });

  // 3. Live IST Desk Status Badge (Mon-Sat, 10am-7pm IST)
  const deskStatusEl = document.getElementById("deskStatus");
  if (deskStatusEl) {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const ist = new Date(utcMs + 5.5 * 3600 * 1000);
    const day = ist.getDay(); // 0=Sun
    const hr = ist.getHours();
    const isOpen = day >= 1 && day <= 6 && hr >= 10 && hr < 19;
    deskStatusEl.innerHTML = isOpen
      ? `<span class="desk-dot open"></span> DESK OPEN · REPLYING FROM GODHRA UNTIL 7PM IST`
      : `<span class="desk-dot"></span> DESK CLOSED · BACK NEXT WORKING DAY AT 10AM IST`;
  }

  // 4. Direct Lines Deck Scroll & Copy Email
  const deskDeck = document.getElementById("deskDeck");
  document.getElementById("directKeepScroll")?.addEventListener("click", () => {
    deskDeck?.scrollBy({ left: 320, behavior: "smooth" });
  });
  document.querySelectorAll("[data-copy-email]").forEach(btn => {
    btn.addEventListener("click", () => {
      const email = btn.getAttribute("data-copy-email");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => showToast(`Copied ${email}`)).catch(() => showToast(email));
      } else {
        showToast(email);
      }
    });
  });

  // 5. Grab Amarlal Near You Tabs
  const NEAR_DATA = {
    online: [
      { icon: "🛍️", label: "Amarlal Direct Shop", href: "shop.html" },
      { icon: "💬", label: "WhatsApp Quick Order", href: "#pick-line" },
      { icon: "📦", label: "Bulk & HORECA Dispatch", href: "#direct-lines" },
      { icon: "🎁", label: "Diwali & Festive Hampers", href: "shop.html?cat=combos" }
    ],
    godhra: [
      { icon: "🏪", label: "Godhra Main Mill & Counter", href: "#come-visit" },
      { icon: "🛒", label: "Panchmahal Kirana Stores", href: "#come-visit" },
      { icon: "🚚", label: "Vadodara & Anand Wholesale", href: "#come-visit" },
      { icon: "🌶️", label: "Ahmedabad & Surat Distributors", href: "#come-visit" }
    ]
  };
  const nearChips = document.getElementById("nearChips");
  function renderNear(tab) {
    if (!nearChips) return;
    const list = NEAR_DATA[tab] || NEAR_DATA.online;
    nearChips.innerHTML = list.map(item => `
      <a class="near-chip" href="${item.href}"><span>${item.icon}</span><span>${item.label}</span></a>
    `).join("");
  }
  document.querySelectorAll("[data-near-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      const tab = btn.getAttribute("data-near-tab");
      document.querySelectorAll("[data-near-tab]").forEach(b => b.classList.toggle("active", b === btn));
      renderNear(tab);
    });
  });
  renderNear("online");

  // 6. Usual Suspects FAQ
  document.querySelectorAll(".faq-q").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const was = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach(x => {
        x.classList.remove("open");
        const s = x.querySelector(".faq-sym");
        if (s) s.textContent = "+";
      });
      if (!was) {
        item.classList.add("open");
        const s = item.querySelector(".faq-sym");
        if (s) s.textContent = "×";
      }
    });
  });
})();
