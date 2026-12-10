// Mobile menu toggle with accessible expanded state.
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

var discipline_menuToggle = document.querySelector(".menu-toggle-nav");
if (discipline_menuToggle && !discipline_menuToggle.dataset.navToggleBound) {
  discipline_menuToggle.dataset.navToggleBound = "true";
  discipline_menuToggle.setAttribute("role", "button");
  discipline_menuToggle.setAttribute("tabindex", "0");
  discipline_menuToggle.setAttribute("aria-expanded", "false");
  discipline_menuToggle.setAttribute("aria-label", "Open product menu");
  discipline_menuToggle.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleMenu();
    }
  });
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

    button.addEventListener("click", function (e) {
      e.preventDefault();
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

  // Submenu toggle
  document.querySelectorAll(".menu-item > a").forEach(link => {
    if (link.dataset.submenuBound) return;
    link.dataset.submenuBound = "true";

    link.addEventListener("click", function (e) {
      if (window.innerWidth <= 1024) {
        const parent = this.parentElement;
        const submenu = parent.querySelector(".submenu");
        if (submenu) {
          e.preventDefault();
          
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

  // Close dropdown and submenus when clicking outside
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

// Scroll Effect
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// -----------------------------------------

const items = document.querySelectorAll(".timeline-item");
const lineFill = document.querySelector(".line-fill");

function revealOnScrollH(){
  const triggerBottom = window.innerHeight * 0.85;

  items.forEach(item => {
    const top = item.getBoundingClientRect().top;

    if(top < triggerBottom){
      item.classList.add("show");
    }
  });

  updateLineFill();
}

function updateLineFill(){
  const timeline = document.querySelector(".timeline");
  const rect = timeline.getBoundingClientRect();
  const windowHeight = window.innerHeight;

  let progress = ((windowHeight - rect.top) / rect.height) * 100;
  progress = Math.max(0, Math.min(100, progress));

  lineFill.style.height = progress + "%";
}

window.addEventListener("scroll", revealOnScrollH);
window.addEventListener("load", revealOnScrollH);

//----------------------------------------------

// Dynamic Year
document.getElementById("year").textContent = new Date().getFullYear();

// Scroll Animation
var discipline_observer2 = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }
  });
},{ threshold:0.2 });

document.querySelectorAll(".fade-up").forEach(el=>{
  discipline_observer2.observe(el);
});

// -----------------------------------------
var discipline_scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

  if(window.scrollY > 400){
    discipline_scrollBtn.classList.add("show");
  }else{
    discipline_scrollBtn.classList.remove("show");
  }

});

discipline_scrollBtn.addEventListener("click", () => {

  window.scrollTo({
    top:0,
    behavior:"smooth"
  });

});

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
            "contact-us": { parent: null, current: "Contact" },

            // About Section
            "about-corporate-profile.html": { parent: null, current: "Corporate Profile" },
            "certificates.html": { parent: null, current: "Certificates & Quality" },
            "BOD.html": { parent: null, current: "Board of Directors" },
            "company-discipline.html": { parent: null, current: "Our History" },

            // Products -> CSSD Stainless Steel Furniture
            "furniture.html": { parent: null, current: "CSSD Stainless Steel Furniture" },
            "dblSink.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "../cssd-furniture-manufacturer/" }, current: "Double Sink Station" },
            "singleSink.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "../cssd-furniture-manufacturer/" }, current: "Single Sink Station" },
            "air-waterGun.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "../cssd-furniture-manufacturer/" }, current: "CSSD Air & Water Gun" },
            "receivingTable.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "../cssd-furniture-manufacturer/" }, current: "CSSD Receiving Table" },
            "storageRack.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "../cssd-furniture-manufacturer/" }, current: "CSSD Storage Rack" },
            "packingTable.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "../cssd-furniture-manufacturer/" }, current: "Packing Table" },
            "linenTable.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "../cssd-furniture-manufacturer/" }, current: "CSSD Linen Inspection Table" },
            "passBox.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "../cssd-furniture-manufacturer/" }, current: "CSSD Pass Box" },
            "transportTrolley.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "../cssd-furniture-manufacturer/" }, current: "Transport Trolley (Hospital Transport Trolley)" },
            "instrumentTrolley.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "../cssd-furniture-manufacturer/" }, current: "Instrument Trolley (Hospital Instrument Trolley)" },
            "packingTablePro.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "../cssd-furniture-manufacturer/" }, current: "CSSD Packing Workstation" },
            "perforatedTray.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "../cssd-furniture-manufacturer/" }, current: "CSSD Perforated Tray" },
            "sterilizingBox.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "../cssd-furniture-manufacturer/" }, current: "CSSD Sterilization Box" },
            "gridTray.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "../cssd-furniture-manufacturer/" }, current: "CSSD Grid Tray" },

            // Products -> Sterilizer
            "Sterilizer.html": { parent: null, current: "Horizontal Steam Sterilizer" },
            "slidingDoor.html": { parent: { name: "Horizontal Steam Sterilizer", url: "../steam-sterilizer-manufacturer.html" }, current: "Automatic Steam Sterilizer (Sliding Door)" },
            "manualDoor.html": { parent: { name: "Horizontal Steam Sterilizer", url: "../steam-sterilizer-manufacturer.html" }, current: "Automatic Steam Sterilizer (Manual Door)" },
            "steam.html": { parent: { name: "Horizontal Steam Sterilizer", url: "../steam-sterilizer-manufacturer.html" }, current: "High-Speed Steam Sterilizer" },
            "ETO.html": { parent: { name: "Horizontal Steam Sterilizer", url: "../steam-sterilizer-manufacturer.html" }, current: "ETO Sterilizer" },
            "autoClave.html": { parent: { name: "Horizontal Steam Sterilizer", url: "../steam-sterilizer-manufacturer.html" }, current: "Autoclave Class B" },

            // Products -> CSSD Equipment
            "equipment.html": { parent: null, current: "CSSD Equipment" }, 
            "autoWasher.html": { parent: { name: "CSSD Equipment", url: "../cssd-equipment-manufacturer.html" }, current: "Automatic Washer Disinfector" },
            "manualWasher.html": { parent: { name: "CSSD Equipment", url: "../cssd-equipment-manufacturer.html" }, current: "Manual Washer Disinfector" },
            "instrumentWasher.html": { parent: { name: "CSSD Equipment", url: "../cssd-equipment-manufacturer.html" }, current: "Sergical Instrument Washer" },
            "ultrasonicCleaner.html": { parent: { name: "CSSD Equipment", url: "../cssd-equipment-manufacturer.html" }, current: "CSSD Ultrasonic Cleaner" },
            "dryingCabinet.html": { parent: { name: "CSSD Equipment", url: "../cssd-equipment-manufacturer.html" }, current: "CSSD Drying Cabinet" },
            "catheterCabinet.html": { parent: { name: "CSSD Equipment", url: "../cssd-equipment-manufacturer.html" }, current: "Catheter Drying Cabinet" },
            "heatSealer.html": { parent: { name: "CSSD Equipment", url: "../cssd-equipment-manufacturer.html" }, current: "Medical Automatic Heat Sealer" },

            // Products -> Automatic / Manual Bed
            "automatic.html": { parent: null, current: "Fully Automatic Bedpan Washer Disinfector" },
            "manual.html": { parent: null, current: "Manual Bedpan Washer" },
            "DUSink.html": { parent: { name: "Manual Bedpan Washer", url: "../manual-bed-pan-washer.html" }, current: "DU Sink Station (Double Utility Sink Station)" },

            // Products -> Hospital Stainless Steel Furniture
            "hospital.html": { parent: null, current: "Hospital Stainless Steel Furniture" },
            "endoscope.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "../hospital-equipment-manufacturer.html" }, current: "Endoscope Storage Cabinet" },
            "instrumentCabinet.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "../hospital-equipment-manufacturer.html" }, current: "SS Instrument Cabinet" },
            "elbow.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "../hospital-equipment-manufacturer.html" }, current: "Scrub Station (Elbow Operated)" },
            "sensor.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "../hospital-equipment-manufacturer.html" }, current: "Scrub Station (Sensor Operated)" },
            "manualScrubStation.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "../hospital-equipment-manufacturer.html" }, current: "Scrub Station (Manual Operated)" },
            "drugTrolley.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "../hospital-equipment-manufacturer.html" }, current: "Drug Trolley (Medicine Trolley)" },
            "swabHolder.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "../hospital-equipment-manufacturer.html" }, current: "SS Swab Holder" },
            "apronStand.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "../hospital-equipment-manufacturer.html" }, current: "Lead Apron Stand" },
            "crashCart.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "../hospital-equipment-manufacturer.html" }, current: "SS Crash Cart" }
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

// Our History bi-directional scroll reveal
function initHistoryReveal() {
  const historyEls = document.querySelectorAll(".history-reveal");
  if (!historyEls.length) return;
  if ("IntersectionObserver" in window) {
    const historyObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
        } else {
          entry.target.classList.remove("in-view");
        }
      });
    }, { threshold: 0.06 });
    historyEls.forEach((el) => historyObserver.observe(el));
  } else {
    historyEls.forEach((el) => el.classList.add("in-view"));
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initHistoryReveal);
} else {
  initHistoryReveal();
}
