const words = ["software", "experiences", "developer tools", "new possibilities"];
const wordNode = document.querySelector("#rotating-word");
let wordIndex = 0;
if (wordNode && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(() => {
    wordNode.classList.add("word-out");
    setTimeout(() => {
      wordIndex = (wordIndex + 1) % words.length;
      wordNode.textContent = words[wordIndex];
      wordNode.classList.remove("word-out");
    }, 220);
  }, 2400);
}
document.querySelector("#year").textContent = new Date().getFullYear();

const revealTargets = document.querySelectorAll(".section-heading, .about-grid, .work-intro, .project-card, .stack-layout, .contact-panel");
revealTargets.forEach((element) => element.classList.add("reveal"));
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((element) => observer.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("visible"));
}

// Keep the navigation aware of the section currently in view.
const navLinks = [...document.querySelectorAll(".nav a")];
const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          const active = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("active", active);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((section) => navObserver.observe(section));
}
