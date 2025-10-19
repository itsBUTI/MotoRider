function adjustNavbarHeight() {
  const navbarHeight = document.querySelector('.navbar').offsetHeight;
  document.documentElement.style.setProperty('--navbar-height', navbarHeight + 'px');
}

window.addEventListener('load', adjustNavbarHeight);

let resizeTimeout;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(adjustNavbarHeight, 150);
});
  document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".filter-btn");
    const helmetSection = document.querySelector(".helmet-section");
    const accessorySection = document.querySelector(".accessory-section");
    const gearSection = document.querySelector(".gear-section");

    buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        // Remove active class from all buttons
        buttons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");

        // Show/hide sections
        if (filter === "all") {
          helmetSection.style.display = "block";
          accessorySection.style.display = "block";
          gearSection.style.display = "block";
        } 
        else if (filter === "helmets") {
          helmetSection.style.display = "block";
          accessorySection.style.display = "none";
          gearSection.style.display = "none";
        } 
        else if (filter === "accessories") {
          helmetSection.style.display = "none";
          accessorySection.style.display = "block";
          gearSection.style.display = "none";
        } 
        else if (filter === "gear") {
          helmetSection.style.display = "none";
          accessorySection.style.display = "none";
          gearSection.style.display = "block";
        }
      });
    });
  });

