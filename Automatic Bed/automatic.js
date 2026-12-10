// Enforce Main Version: HTTPS and non-WWW (Canonical Redirect)
if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
  if (window.location.protocol === 'http:' || window.location.hostname.startsWith('www.')) {
    window.location.replace('https://' + window.location.hostname.replace(/^www\./, '') + window.location.pathname + window.location.search);
  }
}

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

var automatic_menuToggle = document.querySelector(".menu-toggle-nav");
if (automatic_menuToggle && !automatic_menuToggle.dataset.navToggleBound) {
  automatic_menuToggle.dataset.navToggleBound = "true";
  automatic_menuToggle.setAttribute("role", "button");
  automatic_menuToggle.setAttribute("tabindex", "0");
  automatic_menuToggle.setAttribute("aria-expanded", "false");
  automatic_menuToggle.setAttribute("aria-label", "Open product menu");
  automatic_menuToggle.addEventListener("keydown", event => {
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

// ---------------------------------------------

const thumbnails = document.querySelectorAll(".thumb-auto");
const mainImage = document.getElementById("mainProductImage-auto");

thumbnails.forEach(thumb => {
  thumb.addEventListener("click", () => {

    thumbnails.forEach(t => t.classList.remove("active-auto"));
    thumb.classList.add("active-auto");

    const newSrc = thumb.querySelector("img").src;
    mainImage.src = newSrc;
  });
});

// -----------------------------------------------

// Dynamic Year
document.getElementById("year").textContent = new Date().getFullYear();

// Scroll Animation
var automatic_observer2 = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }
  });
},{ threshold:0.2 });

document.querySelectorAll(".fade-up").forEach(el=>{
  automatic_observer2.observe(el);
});

// -----------------------------------------
var automatic_scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

  if(window.scrollY > 400){
    automatic_scrollBtn.classList.add("show");
  }else{
    automatic_scrollBtn.classList.remove("show");
  }

});

automatic_scrollBtn.addEventListener("click", () => {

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
            "corporate-profile.html": { parent: null, current: "Corporate Profile" },
            "company-certificates.html": { parent: null, current: "Certificates & Quality" },
            "board-of-directors.html": { parent: null, current: "Board of Directors" },
            "discipline.html": { parent: null, current: "Our History" },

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

// Product Image Search/Zoom Lightbox
document.addEventListener("DOMContentLoaded", () => {
  const sliders = document.querySelectorAll(".image-slider-products");
  if (!sliders.length) return;

  let modal = document.getElementById("productLightboxModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "productLightboxModal";
    modal.className = "product-lightbox";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Product Image Preview");
    modal.innerHTML = `
      <div class="product-lightbox-backdrop"></div>
      <div class="product-lightbox-dialog">
        <button type="button" class="product-lightbox-close" aria-label="Close image preview">&times;</button>
        <div class="product-lightbox-stage">
          <img src="" alt="Product Preview" class="product-lightbox-img">
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  const modalImg = modal.querySelector(".product-lightbox-img");
  const modalStage = modal.querySelector(".product-lightbox-stage");
  const closeBtn = modal.querySelector(".product-lightbox-close");
  const backdrop = modal.querySelector(".product-lightbox-backdrop");

  function openLightbox(src, alt) {
    if (!src) return;
    modalImg.src = src;
    modalImg.alt = alt || "Product Preview";
    modalImg.style.transformOrigin = "center center";
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (backdrop) backdrop.addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeLightbox();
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

  sliders.forEach((box) => {
    const img = box.querySelector("img");
    if (!img) return;
    if (!box.querySelector(".product-zoom-btn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "product-zoom-btn";
      btn.setAttribute("aria-label", "View larger product image");
      btn.setAttribute("title", "Zoom image");
      btn.innerHTML = '<i class="fa-solid fa-magnifying-glass-plus" aria-hidden="true"></i>';
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        openLightbox(img.currentSrc || img.src, img.alt);
      });
      box.appendChild(btn);
    }
    img.addEventListener("click", () => {
      openLightbox(img.currentSrc || img.src, img.alt);
    });
  });
});

/* VLS-LOCATION-TAB-TOGGLE */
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