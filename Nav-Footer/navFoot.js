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
window.toggleMenu = toggleMenu;

{
  var navFoot_menuToggle = document.querySelector(".menu-toggle-nav");
  if (navFoot_menuToggle && !navFoot_menuToggle.dataset.navToggleBound) {
    navFoot_menuToggle.dataset.navToggleBound = "true";
    navFoot_menuToggle.removeAttribute("onclick");
    navFoot_menuToggle.setAttribute("role", "button");
    navFoot_menuToggle.setAttribute("tabindex", "0");
    navFoot_menuToggle.setAttribute("aria-expanded", "false");
    navFoot_menuToggle.setAttribute("aria-label", "Open product menu");
    navFoot_menuToggle.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      toggleMenu();
    });
    navFoot_menuToggle.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleMenu();
      }
    });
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


// Dropdown toggle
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


// Scroll effect
window.addEventListener("scroll", function () {

  const navbar = document.querySelector(".navbar");

  navbar.classList.toggle("scrolled", window.scrollY > 50);

});


// -----------------------------------------------------------

// -----------------------------------------------------------

const sharedFooterHTML = `
            <div class="scan-border"></div>

            <div class="container1">

            <div class="grid1 fade-up">
                <!-- COLUMN 1 -->
                <div>
                                <a href="index.html" class="footer-logo footer-logo--plain"><img src="public/logo-removebg-preview.png" alt="Vida Life Sciences"></a>
                <h3>Navigation</h3>
                <ul>
                    <li><a href="index.html">Home</a></li>
                    <li><a href="about-corporate-profile.html">Corporate Profile</a></li>
                    <li><a href="company-certificates.html">Certificates & Quality</a></li>
                    <li><a href="company-discipline.html">Our History</a></li>
                    <li><a href="board-of-directors.html">Board of Directors</a></li>
                    <li><a href="customer-reviews.html">Customer Reviews</a></li>
                    <li><a href="contact-us.html">Contact Us</a></li>
                </ul>
                </div>

                <!-- COLUMN 3 -->
                <div>
                <h3>Product Range</h3>
                <ul class="product-range-list">
                    <li><a href="steam-sterilizer-manufacturer.html">Horizontal Steam Sterilizer</a></li>
                    <li><a href="sliding-door-steam-sterilizer.html">Automatic Steam Sterilizer (Sliding Door)</a></li>
                    <li><a href="manual-door-steam-sterilizer.html">Automatic Steam Sterilizer (Manual Door)</a></li>
                    <li><a href="hospital-steam-sterilizer.html">High-Speed Steam Sterilizer</a></li>
                    <li><a href="eto-sterilizer-manufacturer.html">ETO Sterilizer</a></li>
                    <li><a href="hospital-autoclave-manufacturer.html">Autoclave Class B</a></li>
                    <li><a href="cssd-equipment-manufacturer.html">CSSD Equipment</a></li>
                    <li><a href="automatic-washer-disinfector.html">Automatic Washer Disinfector</a></li>
                    <li><a href="manual-washer-disinfector.html">Manual Washer Disinfector</a></li>
                    <li><a href="surgical-instrument-washer.html">Sergical Instrument Washer</a></li>
                    <li><a href="ultrasonic-cleaner-for-cssd.html">CSSD Ultrasonic Cleaner</a></li>
                    <li><a href="cssd-drying-cabinet.html">CSSD Drying Cabinet</a></li>
                    <li><a href="catheter-storage-cabinet.html">Catheter Drying Cabinet</a></li>
                    <li><a href="medical-heat-sealer.html">Medical Automatic Heat Sealer</a></li>
                    <li><a href="cssd-furniture-manufacturer.html">CSSD Stainless Steel Furniture</a></li>
                    <li><a href="double-sink-unit.html">Double Sink Station</a></li>
                    <li><a href="single-sink-unit.html">Single Sink Station</a></li>
                    <li><a href="cssd-air-water-gun.html">CSSD Air & Water Gun</a></li>
                    <li><a href="cssd-receiving-table.html">CSSD Receiving Table</a></li>
                    <li><a href="cssd-storage-rack.html">CSSD Storage Rack</a></li>
                    <li><a href="cssd-equipment-cabinet.html">CSSD Equipment Table</a></li>
                    <li><a href="cssd-packing-table.html">Packing Table</a></li>
                    <li><a href="cssd-linen-inspection-table.html">CSSD Linen Inspection Table</a></li>
                    <li><a href="cssd-pass-box.html">CSSD Pass Box</a></li>
                    <li><a href="cssd-transport-trolley.html">Transport Trolley (Hospital Transport Trolley)</a></li>
                    <li><a href="cssd-instrument-trolley.html">Instrument Trolley (Hospital Instrument Trolley)</a></li>
                    <li><a href="cssd-packing-workstation.html">CSSD Packing Workstation</a></li>
                    <li><a href="cssd-perforated-tray.html">CSSD Perforated Tray</a></li>
                    <li><a href="cssd-sterilization-box.html">CSSD Sterilization Box</a></li>
                    <li><a href="cssd-grid-tray.html">CSSD Grid Tray</a></li>
                    <li><a href="automatic-bed-pan-washer.html">Fully Automatic Bedpan Washer Disinfector</a></li>
                    <li><a href="manual-bed-pan-washer.html">Manual Bedpan Washer</a></li>
                    <li><a href="dirty-utility-sink.html">DU Sink Station (Double Utility Sink Station)</a></li>
                    <li><a href="hospital-equipment-manufacturer.html">Hospital Stainless Steel Furniture</a></li>
                    <li><a href="endoscope-storage-cabinet.html">Endoscope Storage Cabinet</a></li>
                    <li><a href="stainless-steel-instrument-cabinet.html">SS Instrument Cabinet</a></li>
                    <li><a href="elbow-operated-scrub-station.html">Scrub Station (Elbow Operated)</a></li>
                    <li><a href="sensor-operated-scrub-station.html">Scrub Station (Sensor Operated)</a></li>
                    <li><a href="manual-scrub-station.html">Scrub Station (Manual Operated)</a></li>
                    <li><a href="hospital-drug-trolley.html">Drug Trolley (Medicine Trolley)</a></li>
                    <li><a href="stainless-steel-swab-holder.html">SS Swab Holder</a></li>
                    <li><a href="stainless-steel-apron-stand.html">Lead Apron Stand</a></li>
                    <li><a href="hospital-crash-cart.html">SS Crash Cart</a></li>
                </ul>
                </div>

                <!-- COLUMN 4 -->
                <div>
                <h3>Contact Us</h3>
                <ul>
                    <li class="footer-contact-item"><i class="fa-solid fa-location-dot"></i><span>Office Address - Bunglow No.4, 2nd Floor, Shriyash, Pune 411016</span></li>
                    <li class="footer-contact-item"><i class="fa-solid fa-phone"></i><a href="tel:+919689491632">+91 9689491632</a></li>
                    <li class="footer-contact-item"><i class="fa-solid fa-envelope"></i><a href="mailto:info@vidalife.com">info@vidalife.com</a></li>
                </ul>
                <div class="socials footer-socials">
                    <a href="https://www.linkedin.com/in/vida-life-science-cssd-063608401" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                        <i class="fab fa-linkedin-in"></i>
                 </a>
                    <a href="https://www.facebook.com/profile.php?id=61573267438701" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                        <i class="fab fa-facebook-f"></i>
                 </a>
                </div>
                <a href="https://search.google.com/local/writereview?placeid=ChIJ9UfzH4TAwjsRKdXWyp_YYEs" target="_blank" rel="noopener noreferrer" class="footer-reviews-btn">
                    <span class="footer-google-badge" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="#EA4335" d="M12 5c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.72 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5 12 5z"/><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.52-1.14 2.82-2.4 3.68l3.7 2.87c2.16-2 3.72-4.94 3.72-8.79z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09L2.18 7.07C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#34A853" d="M12 23c3.24 0 5.95-1.08 7.93-2.91l-3.7-2.87c-1.08.72-2.45 1.16-4.23 1.16-2.86 0-5.29-2.31-6.16-5.29l-3.66 2.84C3.99 20.53 7.7 23 12 23z"/></svg></span>
                    <span>Review Us on Google</span>
                </a>
                </div>

            </div>

            <!-- BOTTOM -->
            <div class="bottom fade-up">
                <div class="copyright">
                    &copy; <span id="year"></span> Vida Life Sciences Pvt. Ltd. All Rights Reserved
                </div>
                <div class="developer">
                    Developed by
                    <a href="https://mindaxisinnovation.com/" target="_blank" rel="noopener noreferrer" class="developer-link">
                        MindAxis Innovation Pvt Ltd
                 </a>
                </div>
            </div>

            </div>`;

const dynamicFooter = document.getElementById("dynamic-footer");
if (dynamicFooter && !dynamicFooter.innerHTML.trim()) {
  dynamicFooter.innerHTML = sharedFooterHTML;
}

// Dynamic Year
const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}

// Scroll Animation
{
  var navFoot_observer2 = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll(".fade-up").forEach(el => {
    navFoot_observer2.observe(el);
  });
}

// -----------------------------------------
{
  var navFoot_scrollBtn = document.getElementById("scrollTopBtn");

  if (navFoot_scrollBtn) {
    window.addEventListener("scroll", () => {

      if (window.scrollY > 400) {
        navFoot_scrollBtn.classList.add("show");
      } else {
        navFoot_scrollBtn.classList.remove("show");
      }

    });

    navFoot_scrollBtn.addEventListener("click", () => {

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    });
  }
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
      "dblSink.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "Double Sink Station" },
      "double-sink-unit": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "Double Sink Station" },
      "singleSink.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "Single Sink Station" },
      "single-sink-unit": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "Single Sink Station" },
      "air-waterGun.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "CSSD Air & Water Gun" },
      "cssd-air-water-gun": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "CSSD Air & Water Gun" },
      "receivingTable.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "CSSD Receiving Table" },
      "cssd-receiving-table": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "CSSD Receiving Table" },
      "storageRack.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "CSSD Storage Rack" },
      "cssd-storage-rack": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "CSSD Storage Rack" },
      "packingTable.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "Packing Table" },
      "cssd-packing-table": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "Packing Table" },
      "linenTable.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "CSSD Linen Inspection Table" },
      "cssd-linen-inspection-table": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "CSSD Linen Inspection Table" },
      "passBox.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "CSSD Pass Box" },
      "cssd-pass-box": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "CSSD Pass Box" },
      "transportTrolley.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "Transport Trolley (Hospital Transport Trolley)" },
      "cssd-transport-trolley": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "Transport Trolley (Hospital Transport Trolley)" },
      "instrumentTrolley.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "Instrument Trolley (Hospital Instrument Trolley)" },
      "cssd-instrument-trolley": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "Instrument Trolley (Hospital Instrument Trolley)" },
      "packingTablePro.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "CSSD Packing Workstation" },
      "cssd-packing-workstation": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "CSSD Packing Workstation" },
      "perforatedTray.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "CSSD Perforated Tray" },
      "cssd-perforated-tray": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "CSSD Perforated Tray" },
      "sterilizingBox.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "CSSD Sterilization Box" },
      "cssd-sterilization-box": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "CSSD Sterilization Box" },
      "gridTray.html": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "CSSD Grid Tray" },
      "cssd-grid-tray": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "CSSD Grid Tray" },

      // Products -> Sterilizer
      "Sterilizer.html": { parent: null, current: "Horizontal Steam Sterilizer" },
      "steam-sterilizer-manufacturer.html": { parent: null, current: "Horizontal Steam Sterilizer" },
      "slidingDoor.html": { parent: { name: "Horizontal Steam Sterilizer", url: "sliding-door-steam-sterilizer.html" }, current: "Automatic Steam Sterilizer (Sliding Door)" },
      "sliding-door-steam-sterilizer.html": { parent: { name: "Horizontal Steam Sterilizer", url: "sliding-door-steam-sterilizer.html" }, current: "Automatic Steam Sterilizer (Sliding Door)" },
      "manualDoor.html": { parent: { name: "Horizontal Steam Sterilizer", url: "manual-door-steam-sterilizer.html" }, current: "Automatic Steam Sterilizer (Manual Door)" },
      "manual-door-steam-sterilizer.html": { parent: { name: "Horizontal Steam Sterilizer", url: "manual-door-steam-sterilizer.html" }, current: "Automatic Steam Sterilizer (Manual Door)" },
      "steam.html": { parent: { name: "Horizontal Steam Sterilizer", url: "steam-sterilizer-manufacturer.html" }, current: "High-Speed Steam Sterilizer" },
      "hospital-steam-sterilizer.html": { parent: { name: "Horizontal Steam Sterilizer", url: "hospital-steam-sterilizer.html" }, current: "High-Speed Steam Sterilizer" },
      "ETO.html": { parent: { name: "Horizontal Steam Sterilizer", url: "eto-sterilizer-manufacturer.html" }, current: "ETO Sterilizer" },
      "eto-sterilizer-manufacturer.html": { parent: { name: "Horizontal Steam Sterilizer", url: "eto-sterilizer-manufacturer.html" }, current: "ETO Sterilizer" },
      "autoClave.html": { parent: { name: "Horizontal Steam Sterilizer", url: "hospital-autoclave-manufacturer.html" }, current: "Autoclave Class B" },
      "hospital-autoclave-manufacturer.html": { parent: { name: "Horizontal Steam Sterilizer", url: "hospital-autoclave-manufacturer.html" }, current: "Autoclave Class B" },

      // Products -> CSSD Equipment
      "equipment.html": { parent: null, current: "CSSD Equipment" },
      "cssd-equipment-manufacturer.html": { parent: null, current: "CSSD Equipment" },
      "cssd-equipment-cabinet": { parent: { name: "CSSD Stainless Steel Furniture", url: "cssd-furniture-manufacturer.html" }, current: "CSSD Equipment Table" },
      "autoWasher.html": { parent: { name: "CSSD Equipment", url: "cssd-equipment-manufacturer.html" }, current: "Automatic Washer Disinfector" },
      "automatic-washer-disinfector.html": { parent: { name: "CSSD Equipment", url: "cssd-equipment-manufacturer.html" }, current: "Automatic Washer Disinfector" },
      "manualWasher.html": { parent: { name: "CSSD Equipment", url: "cssd-equipment-manufacturer.html" }, current: "Manual Washer Disinfector" },
      "manual-washer-disinfector.html": { parent: { name: "CSSD Equipment", url: "cssd-equipment-manufacturer.html" }, current: "Manual Washer Disinfector" },
      "instrumentWasher.html": { parent: { name: "CSSD Equipment", url: "cssd-equipment-manufacturer.html" }, current: "Sergical Instrument Washer" },
      "surgical-instrument-washer.html": { parent: { name: "CSSD Equipment", url: "cssd-equipment-manufacturer.html" }, current: "Sergical Instrument Washer" },
      "ultrasonicCleaner.html": { parent: { name: "CSSD Equipment", url: "cssd-equipment-manufacturer.html" }, current: "CSSD Ultrasonic Cleaner" },
      "ultrasonic-cleaner-for-cssd.html": { parent: { name: "CSSD Equipment", url: "cssd-equipment-manufacturer.html" }, current: "CSSD Ultrasonic Cleaner" },
      "dryingCabinet.html": { parent: { name: "CSSD Equipment", url: "cssd-equipment-manufacturer.html" }, current: "CSSD Drying Cabinet" },
      "cssd-drying-cabinet.html": { parent: { name: "CSSD Equipment", url: "cssd-equipment-manufacturer.html" }, current: "CSSD Drying Cabinet" },
      "catheterCabinet.html": { parent: { name: "CSSD Equipment", url: "cssd-equipment-manufacturer.html" }, current: "Catheter Drying Cabinet" },
      "catheter-storage-cabinet.html": { parent: { name: "CSSD Equipment", url: "cssd-equipment-manufacturer.html" }, current: "Catheter Drying Cabinet" },
      "heatSealer.html": { parent: { name: "CSSD Equipment", url: "cssd-equipment-manufacturer.html" }, current: "Medical Automatic Heat Sealer" },
      "medical-heat-sealer.html": { parent: { name: "CSSD Equipment", url: "cssd-equipment-manufacturer.html" }, current: "Medical Automatic Heat Sealer" },

      // Products -> Automatic / Manual Bed
      "automatic.html": { parent: null, current: "Fully Automatic Bedpan Washer Disinfector" },
      "automatic-bed-pan-washer.html": { parent: null, current: "Fully Automatic Bedpan Washer Disinfector" },
      "manual.html": { parent: null, current: "Manual Bedpan Washer" },
      "manual-bed-pan-washer.html": { parent: null, current: "Manual Bedpan Washer" },
      "DUSink.html": { parent: { name: "Manual Bedpan Washer", url: "manual-bed-pan-washer.html" }, current: "DU Sink Station (Double Utility Sink Station)" },
      "dirty-utility-sink.html": { parent: { name: "Manual Bedpan Washer", url: "manual-bed-pan-washer.html" }, current: "DU Sink Station (Double Utility Sink Station)" },

      // Products -> Hospital Stainless Steel Furniture
      "hospital.html": { parent: null, current: "Hospital Stainless Steel Furniture" },
      "hospital-equipment-manufacturer.html": { parent: null, current: "Hospital Stainless Steel Furniture" },
      "endoscope.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "Endoscope Storage Cabinet" },
      "endoscope-storage-cabinet.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "Endoscope Storage Cabinet" },
      "instrumentCabinet.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "SS Instrument Cabinet" },
      "stainless-steel-instrument-cabinet.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "SS Instrument Cabinet" },
      "elbow.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "Scrub Station (Elbow Operated)" },
      "elbow-operated-scrub-station.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "Scrub Station (Elbow Operated)" },
      "sensor.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "Scrub Station (Sensor Operated)" },
      "sensor-operated-scrub-station.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "Scrub Station (Sensor Operated)" },
      "manualScrubStation.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "Scrub Station (Manual Operated)" },
      "manual-scrub-station.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "Scrub Station (Manual Operated)" },
      "drugTrolley.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "Drug Trolley (Medicine Trolley)" },
      "hospital-drug-trolley.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "Drug Trolley (Medicine Trolley)" },
      "swabHolder.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "SS Swab Holder" },
      "stainless-steel-swab-holder.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "SS Swab Holder" },
      "apronStand.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "Lead Apron Stand" },
      "stainless-steel-apron-stand.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "Lead Apron Stand" },
      "crashCart.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "SS Crash Cart" },
      "hospital-crash-cart.html": { parent: { name: "Hospital Stainless Steel Furniture", url: "hospital-equipment-manufacturer.html" }, current: "SS Crash Cart" }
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

// FAQ Accordion Toggle with Smooth Slide Transition
document.addEventListener("DOMContentLoaded", () => {
  const faqItems = document.querySelectorAll(".faq-item");
  
  faqItems.forEach(item => {
    const summary = item.querySelector("summary");
    const answer = item.querySelector(".faq-answer");
    if (!summary || !answer) return;
    
    summary.addEventListener("click", (e) => {
      e.preventDefault(); // Stop native toggle so we can control animation
      
      const isOpen = item.hasAttribute("open");
      
      // Close all other open items
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.hasAttribute("open")) {
          const otherAnswer = otherItem.querySelector(".faq-answer");
          if (otherAnswer) {
            otherAnswer.style.height = `${otherAnswer.scrollHeight}px`;
            otherAnswer.offsetHeight; // trigger reflow
            otherAnswer.style.transition = "all 0.3s ease";
            otherAnswer.style.height = "0";
            otherAnswer.style.paddingTop = "0";
            otherAnswer.style.paddingBottom = "0";
            otherAnswer.style.opacity = "0";
            setTimeout(() => {
              otherItem.removeAttribute("open");
              otherAnswer.style.transition = "";
              otherAnswer.style.height = "";
              otherAnswer.style.paddingTop = "";
              otherAnswer.style.paddingBottom = "";
              otherAnswer.style.opacity = "";
            }, 300);
          } else {
            otherItem.removeAttribute("open");
          }
        }
      });
      
      if (isOpen) {
        // Smoothly close current item
        answer.style.height = `${answer.scrollHeight}px`;
        answer.offsetHeight; // trigger reflow
        answer.style.transition = "all 0.3s ease";
        answer.style.height = "0";
        answer.style.paddingTop = "0";
        answer.style.paddingBottom = "0";
        answer.style.opacity = "0";
        setTimeout(() => {
          item.removeAttribute("open");
          answer.style.transition = "";
          answer.style.height = "";
          answer.style.paddingTop = "";
          answer.style.paddingBottom = "";
          answer.style.opacity = "";
        }, 300);
      } else {
        // Smoothly open current item
        item.setAttribute("open", "");
        const fullHeight = answer.scrollHeight;
        answer.style.height = "0";
        answer.style.paddingTop = "0";
        answer.style.paddingBottom = "0";
        answer.style.opacity = "0";
        answer.offsetHeight; // trigger reflow
        
        answer.style.transition = "all 0.3s ease";
        answer.style.height = `${fullHeight}px`;
        answer.style.paddingBottom = "20px"; // Restore CSS padding-bottom
        answer.style.opacity = "1";
        
        setTimeout(() => {
          answer.style.transition = "";
          answer.style.height = "";
          answer.style.paddingTop = "";
          answer.style.paddingBottom = "";
          answer.style.opacity = "";
        }, 300);
      }
    });
  });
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
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeLightbox();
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

// Category Product Cards Bi-Directional Scroll Animation
function initCategoryCardsReveal() {
  if (document.body.dataset.categoryCardsBound === "true") return;
  const cards = document.querySelectorAll(".product-row-vida-product1");
  if (!cards.length) return;
  document.body.dataset.categoryCardsBound = "true";
  cards.forEach((card, idx) => {
    card.style.transitionDelay = `${(idx % 3) * 0.08}s`;
  });
  if ("IntersectionObserver" in window) {
    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
        } else {
          entry.target.classList.remove("in-view");
        }
      });
    }, { threshold: 0.05 });
    cards.forEach((card) => cardObserver.observe(card));
  } else {
    cards.forEach((card) => card.classList.add("in-view"));
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initCategoryCardsReveal);
} else {
  initCategoryCardsReveal();
}

/* VLS-LOCATION-TAB-TOGGLE */
(function initVlsLocationTab() {
  function bind() {
    const tabBtn = document.getElementById("homeLocationTab");
    const panel = document.getElementById("homeLocationPanel");
    if (!tabBtn || !panel || tabBtn.dataset.locBound) return;
    tabBtn.dataset.locBound = "true";
    tabBtn.addEventListener("click", () => {
      const isExpanded = tabBtn.getAttribute("aria-expanded") === "true";
      tabBtn.setAttribute("aria-expanded", String(!isExpanded));
      panel.hidden = isExpanded;
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bind);
  } else {
    bind();
  }
})();