"use strict";
(function () {
  // From source to pack accordion + dynamic image switcher
  const procImg = document.getElementById("procImg");
  const procNum = document.getElementById("procNum");
  const procLbl = document.getElementById("procLbl");
  const steps = document.querySelectorAll(".proc-step");

  steps.forEach(step => {
    const btn = step.querySelector(".proc-btn");
    btn?.addEventListener("click", () => {
      steps.forEach(s => {
        s.classList.remove("open");
        const ic = s.querySelector(".ic");
        if (ic) ic.textContent = "+";
      });
      step.classList.add("open");
      const ic = step.querySelector(".ic");
      if (ic) ic.textContent = "×";
      if (procImg) procImg.src = step.getAttribute("data-img") || "images/img-35.jpg";
      if (procNum) procNum.textContent = step.getAttribute("data-num") || "01";
      if (procLbl) procLbl.textContent = step.getAttribute("data-lbl") || "CAREFUL SOURCING";
    });
  });

  // Glad you asked FAQ accordion
  document.querySelectorAll(".faq-q").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const was = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach(x => {
        x.classList.remove("open");
        const sym = x.querySelector(".faq-sym");
        if (sym) sym.textContent = "+";
      });
      if (!was) {
        item.classList.add("open");
        const sym = item.querySelector(".faq-sym");
        if (sym) sym.textContent = "×";
      }
    });
  });

  // Story Reel modal
  const modal = document.getElementById("reel");
  const frame = document.getElementById("reelFrame");
  const openBtn = document.getElementById("storyReelBtn");
  if (modal && frame && openBtn) {
    const open = () => {
      frame.src = "https://www.instagram.com/reel/DOfh_w2DcOf/embed/";
      modal.hidden = false;
      document.body.style.overflow = "hidden";
    };
    const close = () => {
      modal.hidden = true;
      frame.src = "about:blank";
      document.body.style.overflow = "";
    };
    openBtn.addEventListener("click", open);
    modal.addEventListener("click", e => { if (e.target.hasAttribute("data-x")) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) close(); });
  }
})();
