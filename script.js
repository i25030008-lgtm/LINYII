// Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
  });

  mobileMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("active");
    });
  });
}

// Scroll Progress (mainly for page 2)
const scrollProgress = document.getElementById("scrollProgress");

if (scrollProgress) {
  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    scrollProgress.style.width = `${progress}%`;
  });
}

// Reveal on Scroll
const revealElements = document.querySelectorAll(
  ".moment-card, .aud-card, .guide-card, .food-panel, .taste-card, .ritual-item, .mini-points div, .promo-qr, .deep-side-note, .food-intro-quote, .return-box"
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, {
  threshold: 0.12
});

revealElements.forEach(el => {
  el.classList.add("reveal");
  observer.observe(el);
});

// Smooth subtle header shadow on scroll
const topbar = document.querySelector(".topbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 20) {
    topbar.style.boxShadow = "0 10px 30px rgba(0,0,0,0.05)";
  } else {
    topbar.style.boxShadow = "none";
  }
});