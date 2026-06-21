/* LifeTap Dashboard — interactions */

(function () {
  "use strict";

  const menuBtn = document.getElementById("menuBtn");
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("navBackdrop");
  const navItems = document.querySelectorAll(".nav-item");

  // ─── Mobile menu ───
  function openMenu() {
    sidebar?.classList.add("open");
    backdrop?.classList.add("show");
    menuBtn?.classList.add("open");
    menuBtn?.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeMenu() {
    sidebar?.classList.remove("open");
    backdrop?.classList.remove("show");
    menuBtn?.classList.remove("open");
    menuBtn?.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  menuBtn?.addEventListener("click", () => {
    sidebar?.classList.contains("open") ? closeMenu() : openMenu();
  });

  backdrop?.addEventListener("click", closeMenu);

  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      if (window.innerWidth <= 768) closeMenu();
    });
  });

  // ─── Scroll spy ───
  const sections = document.querySelectorAll("section[id], header[id]");

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navItems.forEach((item) => {
          item.classList.toggle("active", item.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
  );

  sections.forEach((s) => spyObserver.observe(s));

  // ─── Reveal on scroll ───
  const revealEls = document.querySelectorAll(".reveal, .reveal-child");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  // ─── Smooth anchor clicks ───
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // ─── Parallax mesh on scroll (subtle) ───
  const meshes = document.querySelectorAll(".mesh");
  let ticking = false;

  window.addEventListener(
    "scroll",
    () => {
      if (ticking || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY * 0.03;
        meshes.forEach((m, i) => {
          m.style.transform = `translateY(${y * (i + 1) * 0.5}px)`;
        });
        ticking = false;
      });
    },
    { passive: true }
  );

  // ─── Stat cards stagger on load ───
  document.querySelectorAll(".stat-card").forEach((card, i) => {
    card.style.animationDelay = `${0.5 + i * 0.08}s`;
  });

  // Escape closes menu
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
})();
