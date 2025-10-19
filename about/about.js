// Optional: Set current year in footer if needed
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in");
      }
    });
  }, { threshold: 0.2 });

  sections.forEach(section => {
    section.classList.add("fade-init");
    observer.observe(section);
  });
});
// Fade-in on scroll
document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("fade-in");
        }
      });
    },
    { threshold: 0.2 }
  );

  document.querySelectorAll(".fade-init").forEach((el) => observer.observe(el));
});

// Stats counter animation
(function setupCounters() {
  const counters = document.querySelectorAll(".counter");
  if (!counters.length) return;

  let started = false;
  const statsBand = document.querySelector(".stats-band");

  const startCounters = () => {
    counters.forEach((counter) => {
      const target = parseInt(counter.getAttribute("data-target"), 10);
      const duration = 1500; // total animation time in ms
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const value = Math.floor(progress * target);
        counter.textContent = value.toLocaleString();
        if (progress < 1) requestAnimationFrame(step);
      };

      requestAnimationFrame(step);
    });
  };

  const bandObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!started && entry.isIntersecting) {
          started = true;
          startCounters();
          bandObserver.disconnect();
        }
      });
    },
    { threshold: 0.3 }
  );

  if (statsBand) bandObserver.observe(statsBand);
})();
  document.addEventListener("DOMContentLoaded", function() {
    const buttons = document.querySelectorAll(".about-cta .btn");

    buttons.forEach(btn => {
      btn.addEventListener("mouseenter", () => {
        buttons.forEach(b => b.classList.remove("active")); // remove from all
        btn.classList.add("active"); // add to hovered one
      });
      btn.addEventListener("mouseleave", () => {
        btn.classList.remove("active"); // optional: remove when leaving
      });
    });
  });

