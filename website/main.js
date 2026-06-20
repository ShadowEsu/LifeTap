// Reveal timeline steps on scroll
const timelineItems = document.querySelectorAll(".timeline li");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2, rootMargin: "0px 0px -40px 0px" }
);

timelineItems.forEach((item, index) => {
  item.style.transitionDelay = `${index * 0.08}s`;
  observer.observe(item);
});

// Subtle nav background on scroll
const nav = document.querySelector(".nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    nav.style.background = "rgba(12, 14, 18, 0.85)";
    nav.style.backdropFilter = "blur(12px)";
    nav.style.borderBottom = "1px solid rgba(255,255,255,0.06)";
  } else {
    nav.style.background = "transparent";
    nav.style.backdropFilter = "none";
    nav.style.borderBottom = "none";
  }
});
