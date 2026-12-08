// -------------------------------------

const certificates = [
  { 
    img: "public/certificate1.jpeg", 
    title: "Manufacturing License", 
    sub: "Govt. of India" 
  },

  { 
    img: "public/certificate2.jpeg", 
    title: "ISO 13485:2016", 
    sub: "International Standards" 
  },

  { 
    img: "public/certificate3.jpeg", 
    title: "ISO 9001:2015", 
    sub: "International Standards" 
  },

  { 
    img: "public/certificate4.jpeg", 
    title: "WHO-GMP Certified", 
    sub: "Compliance Authority" 
  },

  { 
    img: "public/certificate5.jpeg", 
    title: "CE Conformity", 
    sub: "Compliance Authority" 
  }
];

const carouselCert = document.getElementById("carousel-cert");

if (carouselCert) {
  carouselCert.innerHTML = "";

  // Ensure lightbox modal exists
  let modal = document.getElementById("certLightboxModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "certLightboxModal";
    modal.className = "product-lightbox";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Certificate Preview");
    modal.innerHTML = `
      <div class="product-lightbox-backdrop"></div>
      <div class="product-lightbox-dialog">
        <button type="button" class="product-lightbox-close" aria-label="Close certificate preview">&times;</button>
        <div class="product-lightbox-stage">
          <img src="" alt="Certificate Preview" class="product-lightbox-img">
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  const modalImg = modal.querySelector(".product-lightbox-img");
  const modalStage = modal.querySelector(".product-lightbox-stage");
  const closeBtn = modal.querySelector(".product-lightbox-close");
  const backdrop = modal.querySelector(".product-lightbox-backdrop");

  function openCert(src, alt) {
    if (!src) return;
    modalImg.src = src;
    modalImg.alt = alt || "Certificate";
    modalImg.style.transformOrigin = "center center";
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeCert() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  if (closeBtn) closeBtn.addEventListener("click", closeCert);
  if (backdrop) backdrop.addEventListener("click", closeCert);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeCert();
    }
  });

  if (modalStage && modalImg) {
    modalStage.addEventListener("mousemove", (e) => {
      const rect = modalStage.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      modalImg.style.transformOrigin = `${x}% ${y}%`;
    });
    modalStage.addEventListener("mouseleave", () => {
      modalImg.style.transformOrigin = "center center";
    });
  }

  certificates.forEach((cert, idx) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "cert-grid-card";
    card.style.transitionDelay = `${(idx % 3) * 0.1}s`;
    card.setAttribute("aria-label", `View ${cert.title}`);
    card.innerHTML = `
      <div class="cert-grid-frame">
        <img src="${cert.img}" alt="${cert.title}" loading="lazy" decoding="async">
      </div>
      <div class="cert-grid-caption">
        <h4>${cert.title}</h4>
        <span>${cert.sub}</span>
      </div>
    `;
    card.addEventListener("click", () => openCert(cert.img, cert.title));
    carouselCert.appendChild(card);
  });

  // Animate hero texts immediately on page open
  const heroEls = document.querySelectorAll(".hero-content-cert > *");
  requestAnimationFrame(() => {
    setTimeout(() => {
      heroEls.forEach((el) => el.classList.add("in-view"));
    }, 60);
  });

  // Bi-directional scroll & initial-load animation for header and certificate cards
  const animEls = document.querySelectorAll(".cert-achievements-header > *, .cert-grid-card");
  if ("IntersectionObserver" in window) {
    const certObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
        } else {
          entry.target.classList.remove("in-view");
        }
      });
    }, { threshold: 0.08 });
    animEls.forEach((el) => certObserver.observe(el));
  } else {
    animEls.forEach((el) => el.classList.add("in-view"));
  }
}
