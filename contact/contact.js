function adjustCarouselHeight() {
  const navbarHeight = document.querySelector('.navbar').offsetHeight;
  document.documentElement.style.setProperty('--navbar-height', navbarHeight + 'px');
}

window.addEventListener('load', adjustCarouselHeight);

let resizeTimeout;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(adjustCarouselHeight, 150);
});
document.addEventListener("DOMContentLoaded", () => {
  // Reveal on load
  document.querySelectorAll(".fade-init").forEach(el => {
    requestAnimationFrame(() => el.classList.add("fade-in"));
  });

  // Button mutual hover in hero (optional enhancement)
  const heroButtons = document.querySelectorAll(".hero-actions .btn");
  heroButtons.forEach(btn => {
    btn.addEventListener("mouseenter", () => {
      heroButtons.forEach(b => {
        b.classList.remove("active");
        b.style.backgroundColor = ""; b.style.color = ""; b.style.borderColor = "";
      });
      btn.classList.add("active");
      btn.style.backgroundColor = "#fff";
      btn.style.color = "#000";
      btn.style.borderColor = "#fff";
    });
    btn.addEventListener("mouseleave", () => {
      btn.classList.remove("active");
      btn.style.backgroundColor = ""; btn.style.color = ""; btn.style.borderColor = "";
    });
  });

  // Form validation
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const charCountEl = document.getElementById("char-count");
  const messageEl = document.getElementById("message");

  // Character count
  const MAX = 1000;
  const updateCount = () => {
    const len = messageEl.value.length;
    charCountEl.textContent = len;
    if (len > MAX) {
      charCountEl.style.color = "#b00020";
    } else {
      charCountEl.style.color = "";
    }
  };
  messageEl.addEventListener("input", updateCount);
  updateCount();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.textContent = "";
    let valid = true;

    const fields = ["name", "email", "topic", "subject", "message", "consent"];
    fields.forEach(id => {
      const el = document.getElementById(id);
      const isCheckbox = el.type === "checkbox";
      const value = isCheckbox ? el.checked : el.value.trim();

      // Basic checks
      let fieldValid = !!value;
      if (id === "email" && fieldValid) {
        fieldValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim());
      }
      if (id === "message") {
        const len = el.value.trim().length;
        fieldValid = len > 5 && len <= MAX;
      }

      if (!fieldValid) {
        valid = false;
        if (isCheckbox) {
          const feedback = el.parentElement.nextElementSibling;
          if (feedback) feedback.classList.add("show");
        } else {
          el.classList.add("is-invalid");
          const feedback = el.nextElementSibling;
          if (feedback && feedback.classList.contains("invalid-feedback")) {
            feedback.style.display = "block";
          }
        }
      } else {
        if (isCheckbox) {
          const feedback = el.parentElement.nextElementSibling;
          if (feedback) feedback.classList.remove("show");
        } else {
          el.classList.remove("is-invalid");
          const feedback = el.nextElementSibling;
          if (feedback && feedback.classList.contains("invalid-feedback")) {
            feedback.style.display = "none";
          }
        }
      }
    });

    if (!valid) {
      status.textContent = "Please review the highlighted fields.";
      status.style.color = "#b00020";
      return;
    }

    // Simulate submission (replace with real POST)
    status.textContent = "Sending…";
    status.style.color = "#6f6f6f";

    setTimeout(() => {
      status.textContent = "Message sent successfully. We’ll get back to you soon.";
      status.style.color = "#0c7a3e";
      form.reset();
      updateCount();
    }, 900);
  });
});
