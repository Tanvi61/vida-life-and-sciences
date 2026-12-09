// Enforce Main Version: HTTPS and non-WWW (Canonical Redirect)
console.log("index.js top-level execution started, readyState:", document.readyState);
if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
  if (window.location.protocol === 'http:' || window.location.hostname.startsWith('www.')) {
    window.location.replace('https://' + window.location.hostname.replace(/^www\./, '') + window.location.pathname + window.location.search);
  }
}

// Function to dynamically position and size submenus on desktop
function adjustSubmenu(submenu) {
  if (window.innerWidth <= 1024) {
    submenu.style.maxHeight = "";
    submenu.style.top = "";
    return;
  }

  // Temporary display block to read scrollHeight correctly if it's hidden
  const originalDisplay = submenu.style.display;
  submenu.style.display = "flex";
  
  const menuItem = submenu.parentElement;
  const parentRect = menuItem.getBoundingClientRect();
  const viewportHeight = window.innerHeight;
  const spaceBelow = viewportHeight - parentRect.top - 20;
  const submenuHeight = submenu.scrollHeight;

  // Restore original display
  submenu.style.display = originalDisplay;

  if (submenuHeight > spaceBelow) {
    const overflow = submenuHeight - spaceBelow;
    const shift = Math.min(overflow, parentRect.top - 20);
    
    if (shift > 0) {
      submenu.style.top = `-${shift}px`;
      submenu.style.maxHeight = `${spaceBelow + shift}px`;
    } else {
      submenu.style.top = "0px";
      submenu.style.maxHeight = `${spaceBelow}px`;
    }
  } else {
    submenu.style.top = "0px";
    submenu.style.maxHeight = "";
  }
}


// Dropdown Toggle
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".dropbtn-nav").forEach(button => {
    if (button.dataset.dropdownBound) return;
    button.dataset.dropdownBound = "true";
    button.setAttribute("aria-expanded", "false");

    button.addEventListener("click", function (event) {
      event.preventDefault();
      this.parentElement.classList.toggle("active-nav");
      this.setAttribute("aria-expanded", String(this.parentElement.classList.contains("active-nav")));
    });
  });

  // Attach hover adjusters to menu items
  document.querySelectorAll(".menu-item").forEach(item => {
    const submenu = item.querySelector(".submenu");
    if (!submenu) return;

    item.addEventListener("mouseenter", () => {
      adjustSubmenu(submenu);
    });

    item.addEventListener("mouseleave", () => {
      if (window.innerWidth > 1024) {
        submenu.style.maxHeight = "";
        submenu.style.top = "";
      }
    });
  });

  document.querySelectorAll(".menu-item > a").forEach(link => {
    if (link.dataset.submenuBound) return;
    link.dataset.submenuBound = "true";

    link.addEventListener("click", function (event) {
      if (window.innerWidth <= 1024) {
        const parent = this.parentElement;
        const submenu = parent.querySelector(".submenu");
        if (submenu) {
          event.preventDefault();
          
          // Close other open submenus in the same dropdown panel
          parent.parentElement.querySelectorAll(".menu-item").forEach(item => {
            if (item !== parent) {
              item.classList.remove("active-submenu");
              const aTag = item.querySelector("a");
              if (aTag) aTag.setAttribute("aria-expanded", "false");
              const otherSub = item.querySelector(".submenu");
              if (otherSub) {
                otherSub.style.maxHeight = "";
                otherSub.style.top = "";
              }
            }
          });

          parent.classList.toggle("active-submenu");
          this.setAttribute("aria-expanded", String(parent.classList.contains("active-submenu")));
        }
      }
    });
  });

  // Close dropdown when clicking outside
  window.addEventListener("click", function (e) {
    document.querySelectorAll(".dropdown-nav").forEach(drop => {
      if (!drop.contains(e.target)) {
        drop.classList.remove("active-nav");
        const button = drop.querySelector(".dropbtn-nav");
        if (button) button.setAttribute("aria-expanded", "false");
      }
    });

    document.querySelectorAll(".menu-item").forEach(item => {
      if (!item.contains(e.target)) {
        item.classList.remove("active-submenu");
        const aTag = item.querySelector("a");
        if (aTag) aTag.setAttribute("aria-expanded", "false");
        const submenu = item.querySelector(".submenu");
        if (submenu) {
          submenu.style.maxHeight = "";
          submenu.style.top = "";
        }
      }
    });
  });
});

// Mobile Menu Toggle
function toggleMenu() {
  const navLinks = document.querySelector(".nav-links-nav");
  const toggle = document.querySelector(".menu-toggle-nav");

  if (!navLinks) return;

  const isOpen = navLinks.classList.toggle("mobile-active-nav");

  if (toggle) {
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close product menu" : "Open product menu");
  }
}

{
  var index_menuToggle = document.querySelector(".menu-toggle-nav");
  if (index_menuToggle && !index_menuToggle.dataset.navToggleBound) {
    index_menuToggle.dataset.navToggleBound = "true";
    index_menuToggle.setAttribute("role", "button");
    index_menuToggle.setAttribute("tabindex", "0");
    index_menuToggle.setAttribute("aria-expanded", "false");
    index_menuToggle.setAttribute("aria-label", "Open product menu");
    index_menuToggle.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleMenu();
      }
    });
  }
}

// Scroll Effect
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

/*----------------------------- */
// HERO BANNER SLIDER
{
  const heroSlider = document.getElementById("heroSlider");
  const heroDotsContainer = document.getElementById("heroDots");
  const heroPrev = document.getElementById("heroPrev");
  const heroNext = document.getElementById("heroNext");

  if (heroSlider && heroDotsContainer) {
    const heroSlides = Array.from(heroSlider.querySelectorAll(".hero-slide"));
    let heroIndex = 0;
    let heroTimer;
    let heroStoppedByClick = false;

    heroSlides.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Go to hero slide ${idx + 1}`);
      if (idx === 0) dot.classList.add("active");
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        goToHeroSlide(idx);
        if (!heroStoppedByClick) resetHeroTimer();
      });
      heroDotsContainer.appendChild(dot);
    });

    const heroDots = Array.from(heroDotsContainer.querySelectorAll("button"));

    function goToHeroSlide(idx) {
      heroIndex = (idx + heroSlides.length) % heroSlides.length;
      heroSlides.forEach((slide, i) => slide.classList.toggle("active", i === heroIndex));
      heroDots.forEach((dot, i) => dot.classList.toggle("active", i === heroIndex));
    }

    function startHeroTimer() {
      clearInterval(heroTimer);
      if (heroStoppedByClick) return;
      heroTimer = setInterval(() => goToHeroSlide(heroIndex + 1), 9000);
    }

    function resetHeroTimer() {
      clearInterval(heroTimer);
      startHeroTimer();
    }

    if (heroPrev) {
      heroPrev.addEventListener("click", (e) => {
        e.stopPropagation();
        goToHeroSlide(heroIndex - 1);
        if (!heroStoppedByClick) resetHeroTimer();
      });
    }

    if (heroNext) {
      heroNext.addEventListener("click", (e) => {
        e.stopPropagation();
        goToHeroSlide(heroIndex + 1);
        if (!heroStoppedByClick) resetHeroTimer();
      });
    }

    const heroSection = heroSlider.closest(".hero");
    if (heroSection) {
      heroSection.addEventListener("click", () => {
        heroStoppedByClick = true;
        clearInterval(heroTimer);
      });
      heroSection.addEventListener("mouseenter", () => clearInterval(heroTimer));
      heroSection.addEventListener("mouseleave", () => {
        if (!heroStoppedByClick) startHeroTimer();
      });
    }

    startHeroTimer();
  }
}

/*----------------------------- */
// FOUNDATION SECTION SCROLL ANIMATION
{
  const foundationElements = document.querySelectorAll(
    ".reveal-up, .reveal-left, .reveal-img, .reveal-float, .foundation-text > *, .foundation-product-card"
  );

  const foundationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active", "in-view");
      } else {
        entry.target.classList.remove("active", "in-view");
      }
    });
  }, { threshold: 0.15 });

  foundationElements.forEach(el => foundationObserver.observe(el));
}

/*----------------------------- */
/* Scroll Reveal Animation */
{
  var index_reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      } else {
        entry.target.classList.remove('active');
      }
    });
  }, { threshold: 0.15 });

  index_reveals.forEach(el => observer.observe(el));
}

function renderLucideIcons() {
  if (window.lucide) {
    lucide.createIcons();
  }
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", renderLucideIcons);
} else {
  renderLucideIcons();
}

/*----------------------------- */
const steps = [
  {
    id:"01",
    title:"Collection & Sorting:",
    desc:"Used instruments are gathered from clinical areas, sorted by type, and transported to the CSSD receiving (dirty) area.",
    icon:"waves",
    bg:"#eff6ff",
    color:"#2563eb",
    img:"public/step1.webp"
  },
  {
    id:"02",
    title:"Pre-Disinfection:",
    desc:"Immediate rinsing or soaking at the point of use and in CSSD to prevent organic matter from drying on instruments.",
    icon:"zap",
    bg:"#fffbeb",
    color:"#f59e0b",
    img:"public/step2.webp"
  },
  {
    id:"03",
    title:"Cleaning (Decontamination:)",
    desc:"A) Manual Cleaning: Disassembly and brushing instruments in enzymatic/detergent solutions.B) Automated Cleaning: Using washer-disinfectors with ultrasonic cleaning to remove biofilms.C) Rinsing: Thorough rinsing with clean, treated water.",
    icon:"scan",
    bg:"#faf5ff",
    color:"#9333ea",
    img:"public/step3.webp"
  },
  {
    id:"04",
    title:"Drying:",
    desc:"Instruments are dried using air or specialized cabinets to prevent corrosion and contamination.",
    icon:"thermometer",
    bg:"#fff1f2",
    color:"#e11d48",
    img:"public/step4.webp"
  },
  {
    id:"05",
    title:"Inspection & Maintenance:",
    desc:"Checking for cleanliness, functionality (hinges, sharpness), damage, and applying lubricant if needed. Items failing inspection are rejected.",
    icon:"package-check",
    bg:"#ecfdf5",
    color:"#059669",
    img:"public/step5.webp"
  },
    {
    id:"06",
    title:"Packaging:",
    desc:"Items are wrapped (often double-wrapped) in sterile barrier materials and labeled for traceability.",
    icon:"package-check",
    bg:"#ecfdf5",
    color:"#059669",
    img:"public/step6.webp"
  },
    {
    id:"07",
    title:"Sterilization:",
    desc:"Using methods like saturated steam (autoclave), ethylene oxide (ETO), or hydrogen peroxide plasma to kill all microorganisms.",
    icon:"package-check",
    bg:"#ecfdf5",
    color:"#059669",
    img:"public/step7.webp"
  },
    {
    id:"08",
    title:"Sterile Storage:",
    desc:"Storing packaged, sterile items in designated clean areas until needed, maintaining sterility.",
    icon:"package-check",
    bg:"#ecfdf5",
    color:"#059669",
    img:"public/step8.webp"
  },
    {
    id:"09",
    title:"Distribution:",
    desc:"Delivering sterile supplies to operating rooms and other departments for patient care.",
    icon:"package-check",
    bg:"#ecfdf5",
    color:"#059669",
    img:"public/step9.webp"
  }
];

const carousel = document.getElementById("carouselStage");
const dotsContainer = document.getElementById("dotsStage");

if (carousel && dotsContainer) {
let activeIndex = 0;
let interval;
let isPaused = false;

/* ========================= */
/* CREATE SLIDES */
/* ========================= */

steps.forEach((step,index)=>{
  const slide = document.createElement("div");
  slide.className="slideStage";
  if(index===0) slide.classList.add("activeStage");

  slide.innerHTML = `
    <div class="slideStage-image">
      <img src="${step.img}" alt="${step.title}" loading="lazy" decoding="async">
    </div>
    <div class="slideStage-content">
      <div class="slideStage-eyebrow">STAGE ${step.id}</div>
      <h4>${step.title.replace(/:+$/, '')}</h4>
      <p>${step.desc}</p>
    </div>
  `;
  carousel.appendChild(slide);

  const dot=document.createElement("button");
  dot.setAttribute("aria-label", `Go to stage ${index + 1}`);
  if(index===0) dot.classList.add("activeStage");
  dot.addEventListener("click",()=>goToSlide(index));
  dotsContainer.appendChild(dot);
});

renderLucideIcons();

/* ========================= */
/* FUNCTIONS */
/* ========================= */

function showSlide(index){
  const slides=document.querySelectorAll(".slideStage");
  const dots=document.querySelectorAll(".dotsStage button");

  slides.forEach(s=>s.classList.remove("activeStage"));
  dots.forEach(d=>d.classList.remove("activeStage"));

  slides[index].classList.add("activeStage");
  dots[index].classList.add("activeStage");
}

function goToSlide(index){
  activeIndex=index;
  showSlide(activeIndex);
  resetAutoPlay();
}

function nextSlide(){
  activeIndex=(activeIndex+1)%steps.length;
  showSlide(activeIndex);
}

function prevSlide(){
  activeIndex=(activeIndex-1+steps.length)%steps.length;
  showSlide(activeIndex);
}

/* ========================= */
/* AUTOPLAY */
/* ========================= */

function startAutoPlay(){
  interval=setInterval(()=>{
    if(!isPaused) nextSlide();
  },5000);
}

function resetAutoPlay(){
  clearInterval(interval);
  startAutoPlay();
}

startAutoPlay();

/* ========================= */
/* CONTROLS */
/* ========================= */

const prevStageBtn = document.getElementById("prevStage");
const nextStageBtn = document.getElementById("nextStage");
const pauseStageBtn = document.getElementById("pauseStage");

if (nextStageBtn) {
  nextStageBtn.onclick = () => { nextSlide(); resetAutoPlay(); };
}
if (prevStageBtn) {
  prevStageBtn.onclick = () => { prevSlide(); resetAutoPlay(); };
}
if (pauseStageBtn) {
  pauseStageBtn.onclick = () => {
    isPaused = !isPaused;
    pauseStageBtn.innerHTML = isPaused ? '<i data-lucide="play"></i>' : '<i data-lucide="pause"></i>';
    pauseStageBtn.setAttribute("aria-label", isPaused ? "Play Autoplay" : "Pause Autoplay");
    renderLucideIcons();
  };
}
}

/*---------------------------- */
// Locations
const locations = [
  { id: 1, name: "Pune (HQ)", lat: 18.5204, lng: 73.8567, color: "#ef4444", size: 1.5 },
  { id: 2, name: "South Africa", lat: -30.5595, lng: 22.9375, color: "#3b82f6", size: 0.8 },
  { id: 3, name: "Bhutan", lat: 27.5142, lng: 90.4336, color: "#3b82f6", size: 0.8 },
  { id: 4, name: "Delhi", lat: 28.7041, lng: 77.1025, color: "#06b6d4", size: 0.5 }
];

// ⭐ Generate stars
const starsContainer = document.getElementById("stars");
if (starsContainer) {
for (let i = 0; i < 80; i++) {
  const star = document.createElement("div");
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.width = star.style.height = Math.random() * 3 + "px";
  star.style.opacity = Math.random();
  starsContainer.appendChild(star);
}
}

// Create arcs from HQ
const hq = locations[0];
const arcsData = locations.slice(1).map(loc => ({
  startLat: hq.lat,
  startLng: hq.lng,
  endLat: loc.lat,
  endLng: loc.lng,
  color: ['rgba(59,130,246,0.5)', 'rgba(6,182,212,0.8)']
}));

function loadScriptOnce(src) {
  const existing = document.querySelector(`script[src="${src}"]`);
  if (existing) {
    return existing.dataset.loaded === "true"
      ? Promise.resolve()
      : new Promise((resolve, reject) => {
          existing.addEventListener("load", resolve, { once: true });
          existing.addEventListener("error", reject, { once: true });
        });
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => {
      script.dataset.loaded = "true";
      resolve();
    };
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function initGlobe() {
  const globeContainer = document.getElementById("globeViz");
  if (!globeContainer || globeContainer.dataset.ready === "true" || !window.Globe) return;

  globeContainer.dataset.ready = "true";

  const globe = Globe()(globeContainer)
    .globeImageUrl("https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg")
    .backgroundColor("rgba(0,0,0,0)")
    .atmosphereColor("#bae6fd")
    .atmosphereAltitude(0.15)
    .labelsData(locations)
    .labelLat(d => d.lat)
    .labelLng(d => d.lng)
    .labelText(d => d.name)
    .labelColor(d => d.color)
    .labelDotRadius(d => d.size)
    .labelAltitude(0.01)
    .arcsData(arcsData)
    .arcColor("color")
    .arcDashLength(0.4)
    .arcDashGap(0.6)
    .arcDashAnimateTime(2000)
    .ringsData(locations)
    .ringColor(() => t => `rgba(255,255,255,${1 - t})`)
    .ringMaxRadius(d => d.id === 1 ? 6 : 3)
    .ringPropagationSpeed(2)
    .ringRepeatPeriod(800);

  globe.controls().autoRotate = true;
  globe.controls().autoRotateSpeed = 1.2;
  globe.pointOfView({ lat: 22, lng: 70, altitude: 2.2 });
}

function prepareGlobe() {
  const globeContainer = document.getElementById("globeViz");
  if (!globeContainer) return;

  const loadGlobe = () => {
    Promise.all([
      loadScriptOnce("https://unpkg.com/three"),
      loadScriptOnce("https://unpkg.com/globe.gl")
    ]).then(initGlobe).catch(() => {
      globeContainer.hidden = true;
    });
  };

  if ("IntersectionObserver" in window) {
    const globeObserver = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        globeObserver.disconnect();
        loadGlobe();
      }
    }, { rootMargin: "500px 0px" });

    globeObserver.observe(globeContainer);
  } else {
    loadGlobe();
  }
}

prepareGlobe();

/*------------------------------- */
// Scroll Animation
const observer1 = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      animateCounter(entry.target.querySelector(".statNum-number"));
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll(".statNum").forEach(stat => {
  observer1.observe(stat);
});

// Counter Animation
function animateCounter(el) {
  const target = +el.getAttribute("data-target");
  const suffix = el.getAttribute("data-suffix");
  let count = 0;
  const speed = target / 100;

  const update = () => {
    count += speed;
    if (count < target) {
      el.textContent = Math.floor(count) + suffix;
      requestAnimationFrame(update);
    } else {
      el.textContent = target + suffix;
    }
  };

  update();
}
/*----------------------------------- */

// Dynamic Year
if (document.getElementById("year")) {
    document.getElementById("year").textContent = new Date().getFullYear();
}

// Scroll Animation
{
  var index_observer2 = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("show");
      }
    });
  },{ threshold:0.2 });

  document.querySelectorAll(".fade-up").forEach(el=>{
    index_observer2.observe(el);
  });
}

// -------------------------------------

{
  var index_scrollBtn = document.getElementById("scrollTopBtn");
  if (index_scrollBtn) {

  window.addEventListener("scroll", () => {

    if(window.scrollY > 400){
      index_scrollBtn.classList.add("show");
    }else{
      index_scrollBtn.classList.remove("show");
    }

  });

  index_scrollBtn.addEventListener("click", () => {

    window.scrollTo({
      top:0,
      behavior:"smooth"
    });

  });
  }
}

renderLucideIcons();

// Dynamic Breadcrumb Logic
document.addEventListener("DOMContentLoaded", () => {
    const breadcrumbContainer = document.querySelector("#dynamic-breadcrumbs");
    
    if (breadcrumbContainer) {
        if (breadcrumbContainer.dataset.breadcrumbsReady === "true") return;

        // Clean up the path to get just the filename
        let path = window.location.pathname.replace(/\/+$/, "");
        let page = path.split("/").pop().split("?")[0].split("#")[0]; 

        // Default to index.html if on the root path
        if (!page || page === "") {
            page = "index.html";
        }

        let prefix = "";
        let pathLower = window.location.pathname.toLowerCase();
        if (pathLower.includes("/bod/") || 
            pathLower.includes("/sterilizer/") || 
            pathLower.includes("/automatic bed/") || 
            pathLower.includes("/cssd equipments/") || 
            pathLower.includes("/discipline/") || 
            pathLower.includes("/hospital/") || 
            pathLower.includes("/manual bed/") || 
            pathLower.includes("/cssd furniture/") || 
            pathLower.includes("/cp/")) {
            prefix = "../";
        }

        const formatBreadcrumbLabel = value => value
            .replace(/\.html?$/i, "")
            .split(/[-_]/)
            .filter(Boolean)
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");

        const breadcrumbMap = {
            // Main Pages
            "index.html": { parent: null, current: "Home" },
            "customer-reviews.html": { parent: null, current: "Customer Reviews" },
            "customer-reviews": { parent: null, current: "Customer Reviews" },
            "contact.html": { parent: null, current: "Contact" },
            "contact-us": { parent: null, current: "Contact" },

            // About Section
            "about-corporate-profile.html": { parent: null, current: "Corporate Profile" },
            "company-certificates.html": { parent: null, current: "Certificates & Quality" },
            "board-of-directors.html": { parent: null, current: "Board of Directors" },
            "company-discipline.html": { parent: null, current: "Our History" },

            // Products -> CSSD Stainless Steel Furniture
            "furniture.html": { parent: null, current: "CSSD Stainless Steel Furniture" },
            "cssd-furniture-manufacturer": { parent: null, current: "CSSD Stainless Steel Furniture" },
            "dblSink.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer" }, current: "Double Sink Station" },
            "double-sink-unit": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer/" }, current: "Double Sink Station" },
            "singleSink.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer" }, current: "Single Sink Station" },
            "single-sink-unit": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer/" }, current: "Single Sink Station" },
            "air-waterGun.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer" }, current: "CSSD Air & Water Gun" },
            "cssd-air-water-gun": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer/" }, current: "CSSD Air & Water Gun" },
            "receivingTable.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer" }, current: "CSSD Receiving Table" },
            "cssd-receiving-table": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer/" }, current: "CSSD Receiving Table" },
            "storageRack.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer" }, current: "CSSD Storage Rack" },
            "cssd-storage-rack": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer/" }, current: "CSSD Storage Rack" },
            "packingTable.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer" }, current: "Packing Table" },
            "cssd-equipment-cabinet": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer/" }, current: "CSSD Equipment Table" },
            "cssd-packing-table": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer/" }, current: "Packing Table" },
            "linenTable.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer" }, current: "CSSD Linen Inspection Table" },
            "cssd-linen-inspection-table": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer/" }, current: "CSSD Linen Inspection Table" },
            "passBox.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer" }, current: "CSSD Pass Box" },
            "cssd-pass-box": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer/" }, current: "CSSD Pass Box" },
            "transportTrolley.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer" }, current: "Transport Trolley (Hospital Transport Trolley)" },
            "cssd-transport-trolley": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer/" }, current: "Transport Trolley (Hospital Transport Trolley)" },
            "instrumentTrolley.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer" }, current: "Instrument Trolley (Hospital Instrument Trolley)" },
            "cssd-instrument-trolley": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer/" }, current: "Instrument Trolley (Hospital Instrument Trolley)" },
            "packingTablePro.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer" }, current: "CSSD Packing Workstation" },
            "cssd-packing-workstation": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer/" }, current: "CSSD Packing Workstation" },
            "perforatedTray.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer" }, current: "CSSD Perforated Tray" },
            "cssd-perforated-tray": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer/" }, current: "CSSD Perforated Tray" },
            "sterilizingBox.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer" }, current: "CSSD Sterilization Box" },
            "cssd-sterilization-box": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer/" }, current: "CSSD Sterilization Box" },
            "gridTray.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer" }, current: "CSSD Grid Tray" },
            "cssd-grid-tray": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer/" }, current: "CSSD Grid Tray" },

            // Products -> Sterilizer
            "Sterilizer.html": { parent: null, current: "Hospital Sterilizers" },
            "steam-sterilizer-manufacturer.html": { parent: null, current: "Hospital Sterilizers" },
            "slidingDoor.html": { parent: { name: "Hospital Sterilizers", url: "steam-sterilizer-manufacturer.html" }, current: "Automatic Steam Sterilizer (Sliding Door)" },
            "manualDoor.html": { parent: { name: "Hospital Sterilizers", url: "steam-sterilizer-manufacturer.html" }, current: "Automatic Steam Sterilizer (Manual Door)" },
            "steam.html": { parent: { name: "Hospital Sterilizers", url: "steam-sterilizer-manufacturer.html" }, current: "High-Speed Steam Sterilizer" },
            "ETO.html": { parent: { name: "Hospital Sterilizers", url: "steam-sterilizer-manufacturer.html" }, current: "ETO Sterilizer" },
            "autoClave.html": { parent: { name: "Hospital Sterilizers", url: "steam-sterilizer-manufacturer.html" }, current: "Autoclave Class B" },

            // Products -> CSSD Equipment
            "equipment.html": { parent: null, current: "CSSD Equipment" }, 
            "autoWasher.html": { parent: { name: "CSSD Equipment", url: "cssd-equipment-manufacturer.html" }, current: "Automatic Washer Disinfector" },
            "manualWasher.html": { parent: { name: "CSSD Equipment", url: "cssd-equipment-manufacturer.html" }, current: "Manual Washer Disinfector" },
            "instrumentWasher.html": { parent: { name: "CSSD Equipment", url: "cssd-equipment-manufacturer.html" }, current: "Sergical Instrument Washer" },
            "ultrasonicCleaner.html": { parent: { name: "CSSD Equipment", url: "cssd-equipment-manufacturer.html" }, current: "CSSD Ultrasonic Cleaner" },
            "dryingCabinet.html": { parent: { name: "CSSD Equipment", url: "cssd-equipment-manufacturer.html" }, current: "CSSD Drying Cabinet" },
            "catheterCabinet.html": { parent: { name: "CSSD Equipment", url: "cssd-equipment-manufacturer.html" }, current: "Catheter Drying Cabinet" },
            "heatSealer.html": { parent: { name: "CSSD Equipment", url: "cssd-equipment-manufacturer.html" }, current: "Medical Automatic Heat Sealer" },

            // Products -> Automatic / Manual Bed
            "automatic.html": { parent: null, current: "Fully Automatic Bedpan Washer Disinfector" },
            "manual.html": { parent: null, current: "Manual Bedpan Washer" },
            "DUSink.html": { parent: { name: "Manual Bedpan Washer", url: "manual-bed-pan-washer.html" }, current: "DU Sink Station (Double Utility Sink Station)" },

            // Products -> Hospital Stainless Steel Furniture
            "hospital.html": { parent: null, current: "Hospital Stainless Steel Furniture" },
            "endoscope.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "Endoscope Storage Cabinet" },
            "instrumentCabinet.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "SS Instrument Cabinet" },
            "elbow.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "Scrub Station (Elbow Operated)" },
            "sensor.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "Scrub Station (Sensor Operated)" },
            "manualScrubStation.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "Scrub Station (Manual Operated)" },
            "drugTrolley.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "Drug Trolley (Medicine Trolley)" },
            "swabHolder.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "SS Swab Holder" },
            "apronStand.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "Lead Apron Stand" },
            "crashCart.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "SS Crash Cart" }
        }

        const cleanPage = page.replace(/\.html?$/i, "");
        const pageData = breadcrumbMap[page] || breadcrumbMap[cleanPage];

        if (pageData) {
            let html = `<ul><li><a href="${prefix}index.html"><i class="fa-solid fa-house"></i> Home</a></li>`;
            
            if (pageData.parent) {
                let parentUrl = pageData.parent.url;
                if (prefix === "../" && !parentUrl.startsWith("../") && !parentUrl.startsWith("http")) {
                    parentUrl = prefix + parentUrl;
                }
                html += `<li class="separator">/</li><li><a href="${parentUrl}">${pageData.parent.name.replace(/\s*\([^)]*\)/g, "").trim()}</a></li>`;
            }
            
            if (page !== "index.html") {
                html += `<li class="separator">/</li><li class="active">${pageData.current.replace(/\s*\([^)]*\)/g, "").trim()}</li>`;
            }
            
            html += `</ul>`;
            breadcrumbContainer.innerHTML = html;
            breadcrumbContainer.dataset.breadcrumbsReady = "true";
        } else {
            // Fallback so something always renders
            breadcrumbContainer.innerHTML = `<ul><li><a href="${prefix}index.html"><i class="fa-solid fa-house"></i> Home</a></li><li class="separator">/</li><li class="active">${formatBreadcrumbLabel(page)}</li></ul>`;
            breadcrumbContainer.dataset.breadcrumbsReady = "true";
        }
    }
});

// Lazy Loading for background videos to optimize page speed / initial page weight
const initLazyVideos = () => {
  console.log("initLazyVideos running");
  const lazyVideos = [].slice.call(document.querySelectorAll("video.lazy-video"));
  console.log("Found lazy videos:", lazyVideos.length);

  if ("IntersectionObserver" in window) {
    console.log("IntersectionObserver is supported");
    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach(video => {
        console.log("Observer entry:", video.target, "isIntersecting:", video.isIntersecting);
        if (video.isIntersecting) {
          for (const source of video.target.children) {
            if (source.tagName === "SOURCE") {
              console.log("Setting src to:", source.dataset.src);
              source.src = source.dataset.src;
            }
          }
          console.log("Loading video...");
          video.target.load();
          const playPromise = video.target.play();
          if (playPromise !== undefined) {
            playPromise.catch(error => {
              console.log("Autoplay was prevented:", error);
            });
          }
          video.target.classList.remove("lazy-video");
          videoObserver.unobserve(video.target);
        }
      });
    });

    lazyVideos.forEach(video => {
      videoObserver.observe(video);
    });
  } else {
    // Fallback for older browsers
    console.log("Fallback to direct load (No IntersectionObserver)");
    lazyVideos.forEach(video => {
      for (const source of video.children) {
        if (source.tagName === "SOURCE") {
          source.src = source.dataset.src;
        }
      }
      video.load();
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.log("Fallback autoplay was prevented:", error);
        });
      }
    });
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initLazyVideos);
} else {
  initLazyVideos();
}

/* ===============================
   WHO WE ARE SQUARE PRODUCT SLIDER
   =============================== */
(() => {
  const slider = document.getElementById("foundationSlider");
  if (!slider) return;

  const track = slider.querySelector(".foundation-slider-track");
  const slides = slider.querySelectorAll(".foundation-slide");
  const dots = slider.querySelectorAll(".foundation-slider-dot");
  const prevBtn = slider.querySelector(".foundation-slider-btn--prev");
  const nextBtn = slider.querySelector(".foundation-slider-btn--next");
  if (!track || !slides.length) return;

  let current = 0;
  let timer = null;

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === current));
  }

  function startAuto() {
    stopAuto();
    timer = setInterval(() => goTo(current + 1), 3200);
  }

  function stopAuto() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      goTo(current - 1);
      startAuto();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      goTo(current + 1);
      startAuto();
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      goTo(i);
      startAuto();
    });
  });

  slider.addEventListener("mouseenter", stopAuto);
  slider.addEventListener("mouseleave", startAuto);

  startAuto();
})();

/* ===============================
   HOME LOCATION TAB TOGGLE
   =============================== */
(() => {
  const tabBtn = document.getElementById("homeLocationTab");
  const panel = document.getElementById("homeLocationPanel");
  if (!tabBtn || !panel || tabBtn.dataset.locBound) return;
  tabBtn.dataset.locBound = "true";

  tabBtn.addEventListener("click", () => {
    const isExpanded = tabBtn.getAttribute("aria-expanded") === "true";
    tabBtn.setAttribute("aria-expanded", String(!isExpanded));
    panel.hidden = isExpanded;
  });
})();
