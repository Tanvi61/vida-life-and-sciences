// Customer Reviews Interactive Logic (Google Review QR Standee, 1-Click Helper & Reviews Carousel)
document.addEventListener("DOMContentLoaded", () => {
  const GOOGLE_REVIEWS_URL =
    "https://search.google.com/local/writereview?placeid=ChIJ9UfzH4TAwjsRKdXWyp_YYEs";

  const qrImgEl = document.getElementById("googleReviewQrImg");

  // Toast helper
  const toastEl = document.getElementById("reviewToast");
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
  }

  // Copy text helper
  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  }

  // 2. 1-Click 5-Star Review Helper
  const presetReviews = {
    general:
      '"Extremely satisfied with the CSSD and sterilization equipment from Vida Life Sciences! Their SS 304/316L build quality, automated PLC controls, and reliable after-sales engineering support are exceptional. Highly recommended!"',
    sterilizers:
      '"Outstanding performance from Vida Life Sciences Horizontal Steam Sterilizers and Autoclaves! Reliable cycle validation, precision safety interlocks, and seamless CSSD commissioning support by their team."',
    washers:
      '"We installed Vida Life Sciences Automatic Washer Disinfectors and Ultrasonic Cleaners in our CSSD. Instrument cleaning efficiency, digital traceability, and service responsiveness have been top-notch!"',
    furniture:
      '"Impressed by the hospital-grade SS 304/316L CSSD furniture from Vida Life Sciences — from packing tables and pass boxes to scrub stations and trolleys. Clean TIG welding and ergonomic design!"',
  };

  const chips = document.querySelectorAll(".helper-chip");
  const quoteEl = document.getElementById("helperReviewQuote");
  const copyBtn = document.getElementById("copyReviewBtn");
  const copyAndOpenBtn = document.getElementById("copyAndOpenBtn");

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      const key = chip.dataset.category;
      if (quoteEl && presetReviews[key]) {
        quoteEl.textContent = presetReviews[key];
      }
    });
  });

  if (copyBtn && quoteEl) {
    copyBtn.addEventListener("click", async () => {
      const cleanText = quoteEl.textContent.replace(/^"|"$/g, "").trim();
      try {
        await copyToClipboard(cleanText);
        showToast("5-Star review copied to clipboard!");
      } catch {
        showToast("Please select and copy the review text.");
      }
    });
  }

  if (copyAndOpenBtn && quoteEl) {
    copyAndOpenBtn.addEventListener("click", async () => {
      const cleanText = quoteEl.textContent.replace(/^"|"$/g, "").trim();
      try {
        await copyToClipboard(cleanText);
        showToast("Review copied! Opening Google Review...");
      } catch {
        showToast("Opening Google Maps listing...");
      }
      window.open(GOOGLE_REVIEWS_URL, "_blank", "noopener,noreferrer");
    });
  }

  // 3. Printable Standee Card Download (PNG generated cleanly via Canvas)
  const downloadBtn = document.getElementById("downloadStandeeBtn");
  if (downloadBtn && qrImgEl) {
    downloadBtn.addEventListener("click", () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = 760;
        canvas.height = 1040;
        const ctx = canvas.getContext("2d");

        // Card background
        ctx.fillStyle = "#fdfbf8";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Outer border
        ctx.strokeStyle = "#d9cbb8";
        ctx.lineWidth = 6;
        ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

        // Header text
        ctx.fillStyle = "#0f172a";
        ctx.textAlign = "center";
        ctx.font = "bold 34px Georgia, serif";
        ctx.fillText("Vida Life Sciences Pvt. Ltd.", 380, 110);

        ctx.fillStyle = "#475569";
        ctx.font = "26px Georgia, serif";
        ctx.fillText("Thanks for Visiting Us Today", 380, 168);

        // Google stars
        ctx.fillStyle = "#fbbc04";
        ctx.font = "42px sans-serif";
        ctx.fillText("★ ★ ★ ★ ★", 380, 232);

        ctx.fillStyle = "#1e293b";
        ctx.font = "bold 24px Inter, Arial, sans-serif";
        ctx.fillText("Scan the QR to leave us a Google Review!", 380, 286);

        // White QR card box
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(180, 330, 400, 400);
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 3;
        ctx.strokeRect(180, 330, 400, 400);

        const drawRestAndDownload = (img) => {
          ctx.drawImage(img, 205, 355, 350, 350);

          // Website URL
          ctx.fillStyle = "#334155";
          ctx.font = "24px Inter, Arial, sans-serif";
          ctx.fillText("www.vidalife.in", 380, 795);

          // 4-color Google bar
          const barColors = ["#ea4335", "#4285f4", "#fbbc05", "#34a853"];
          const barW = 140;
          barColors.forEach((color, idx) => {
            ctx.fillStyle = color;
            ctx.fillRect(100 + idx * barW, 845, barW, 8);
          });

          ctx.fillStyle = "#64748b";
          ctx.font = "18px Inter, Arial, sans-serif";
          ctx.fillText("CSSD & Hospital Sterilization Equipment • Pune, India", 380, 915);

          const link = document.createElement("a");
          link.download = "vida-life-sciences-review-standee.png";
          link.href = canvas.toDataURL("image/png");
          link.click();
          showToast("Printable standee card downloaded!");
        };

        if (qrImgEl.complete && qrImgEl.naturalWidth > 0) {
          drawRestAndDownload(qrImgEl);
        } else {
          const img = new Image();
          img.onload = () => drawRestAndDownload(img);
          img.onerror = () => window.print();
          img.src = qrImgEl.getAttribute("src") || "public/images/google-review-qr.png";
        }
      } catch {
        window.print();
      }
    });
  }

  // 4. Customer Reviews Carousel (Dummy Reviews)
  const track = document.getElementById("reviewsCarouselTrack");
  const slides = Array.from(document.querySelectorAll(".review-slide"));
  const prevBtn = document.getElementById("reviewsPrevBtn");
  const nextBtn = document.getElementById("reviewsNextBtn");
  const dotsWrap = document.getElementById("reviewsCarouselDots");

  let currentIndex = 0;

  function getVisibleCount() {
    return window.innerWidth <= 768 ? 1 : 2;
  }

  function getMaxIndex() {
    return Math.max(0, slides.length - getVisibleCount());
  }

  function buildDots() {
    if (!dotsWrap) return;
    const totalPositions = getMaxIndex() + 1;
    dotsWrap.innerHTML = "";
    for (let i = 0; i < totalPositions; i++) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot" + (i === currentIndex ? " active" : "");
      dot.setAttribute("aria-label", `Go to review group ${i + 1}`);
      dot.addEventListener("click", () => {
        currentIndex = i;
        updateCarousel();
      });
      dotsWrap.appendChild(dot);
    }
  }

  function updateCarousel() {
    if (!track || slides.length === 0) return;
    const visibleCount = getVisibleCount();
    const maxIdx = getMaxIndex();
    if (currentIndex > maxIdx) currentIndex = maxIdx;
    if (currentIndex < 0) currentIndex = 0;

    const slidePercent = 100 / visibleCount;
    track.style.transform = `translateX(-${currentIndex * slidePercent}%)`;

    if (dotsWrap) {
      const dots = dotsWrap.querySelectorAll(".carousel-dot");
      if (dots.length !== maxIdx + 1) {
        buildDots();
      } else {
        dots.forEach((d, idx) => d.classList.toggle("active", idx === currentIndex));
      }
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      const maxIdx = getMaxIndex();
      currentIndex = currentIndex <= 0 ? maxIdx : currentIndex - 1;
      updateCarousel();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const maxIdx = getMaxIndex();
      currentIndex = currentIndex >= maxIdx ? 0 : currentIndex + 1;
      updateCarousel();
    });
  }

  window.addEventListener("resize", () => {
    buildDots();
    updateCarousel();
  });

  buildDots();
  updateCarousel();

  // Read more / Read less toggle on longer reviews
  document.querySelectorAll(".review-read-more").forEach((btn) => {
    btn.addEventListener("click", () => {
      const textEl = btn.previousElementSibling;
      if (!textEl) return;
      const expanded = btn.getAttribute("aria-expanded") === "true";
      if (expanded) {
        textEl.textContent = textEl.dataset.shortText;
        btn.textContent = "Read more";
        btn.setAttribute("aria-expanded", "false");
      } else {
        textEl.textContent = textEl.dataset.fullText;
        btn.textContent = "Read less";
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
});
