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
function showBMWModal() {
    document.getElementById('bmwModal').style.display = 'flex';
    document.body.classList.add('modal-open');
  }

  function hideBMWModal() {
    document.getElementById('bmwModal').style.display = 'none';
    document.body.classList.remove('modal-open');
  }
  function showBMWModal() {
    document.getElementById('bmwModal').style.display = 'flex';
    document.body.classList.add('modal-open');
  }

  function hideBMWModal() {
    document.getElementById('bmwModal').style.display = 'none';
    document.body.classList.remove('modal-open');
  }
// === Utility Functions ===
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.style.display = "flex";
    document.body.classList.add("modal-open");
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.style.display = "none";
    document.body.classList.remove("modal-open");
  }
}

// === Yamaha ===
function showYamahaModal() { openModal("yamahaModal"); }
function hideYamahaModal() { closeModal("yamahaModal"); }

// === Kawasaki ===
function showKawasakiModal() { openModal("kawasakiModal"); }
function hideKawasakiModal() { closeModal("kawasakiModal"); }

// === Honda ===
function showHondaModal() { openModal("hondaModal"); }
function hideHondaModal() { closeModal("hondaModal"); }

// === Ducati ===
function showDucatiModal() { openModal("ducatiModal"); }
function hideDucatiModal() { closeModal("ducatiModal"); }

// === BMW ===
function showBMWModal() { openModal("bmwModal"); }
function hideBMWModal() { closeModal("bmwModal"); }

// === Triumph ===
function showTriumphModal() { openModal("triumphModal"); }
function hideTriumphModal() { closeModal("triumphModal"); }

// === Close modal when clicking outside content ===
window.addEventListener("click", function(event) {
  const modals = document.querySelectorAll(".bike-modal");
  modals.forEach(modal => {
    if (event.target === modal) {
      modal.style.display = "none";
      document.body.classList.remove("modal-open");
    }
  });
});

// === Optional: Close modal with Escape key ===
window.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    const modals = document.querySelectorAll(".bike-modal");
    modals.forEach(modal => {
      if (modal.style.display === "flex") {
        modal.style.display = "none";
        document.body.classList.remove("modal-open");
      }
    });
  }
});

