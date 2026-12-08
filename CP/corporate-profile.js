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

{
  var cp_menuToggle = document.querySelector(".menu-toggle-nav");
  if (cp_menuToggle && !cp_menuToggle.dataset.navToggleBound) {
    cp_menuToggle.dataset.navToggleBound = "true";
    cp_menuToggle.setAttribute("role", "button");
    cp_menuToggle.setAttribute("tabindex", "0");
    cp_menuToggle.setAttribute("aria-expanded", "false");
    cp_menuToggle.setAttribute("aria-label", "Open product menu");
    cp_menuToggle.addEventListener("keydown", event => {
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

// -------------------------------------------------
const video = document.querySelector(".bg-video");
const playBtn = document.querySelector(".play-button");

if (video) {
  const initLazyVideo = () => {
    const source = video.querySelector("source");
    if (source && source.dataset.src && (!source.src || source.src === "")) {
      source.src = source.dataset.src;
      video.load();
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.log("Autoplay was prevented on corporate profile video:", error);
        });
      }
    }
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          initLazyVideo();
          observer.unobserve(video);
        }
      });
    });
    observer.observe(video);
  } else {
    initLazyVideo();
  }
}

if (playBtn && video) {
    playBtn.addEventListener("click", () => {
      const source = video.querySelector("source");
      if (source && source.dataset.src && (!source.src || source.src === "")) {
        source.src = source.dataset.src;
        video.load();
      }
      if(video.paused){
        video.play();
      }else{
        video.pause();
      }
    });
}
// -------------------------------------------------

// Scroll Reveal
var cp_reveals = document.querySelectorAll(".reveal-RC");

const observerRC = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active-RC");
    }
  });
}, { threshold: 0.3 });

cp_reveals.forEach(el => observerRC.observe(el));

// Counter Animation
const counters = document.querySelectorAll(".number-RC");

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {

      const counter = entry.target;
      const target = +counter.getAttribute("data-count");
      let count = 0;
      const speed = 20;

      const update = () => {
        if (count < target) {
          count++;
          counter.innerText = count + (target === 300 ? "+" : "%");
          setTimeout(update, speed);
        }
      };

      update();
      counterObserver.unobserve(counter);
    }
  });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

const revealElement = document.querySelector(".reveal-working");

if (revealElement) {
const observerWorking = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active-working");
    }
  });
}, { threshold: 0.3 });

observerWorking.observe(revealElement);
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

// Our Purpose in Healthcare bi-directional scroll animation
function initPurposeReveal() {
  const purposeEls = document.querySelectorAll(".purpose-text, .purpose-text ul li, .purpose-image");
  if (!purposeEls.length) return;
  if ("IntersectionObserver" in window) {
    const purposeObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
        } else {
          entry.target.classList.remove("in-view");
        }
      });
    }, { threshold: 0.1 });
    purposeEls.forEach((el) => purposeObserver.observe(el));
  } else {
    purposeEls.forEach((el) => el.classList.add("in-view"));
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPurposeReveal);
} else {
  initPurposeReveal();
}
