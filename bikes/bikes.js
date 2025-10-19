// Core utilities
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



// Click outside to close
window.addEventListener("click", (e) => {
  const modals = document.querySelectorAll(".bike-modal");
  modals.forEach(modal => {
    if (e.target === modal) {
      modal.style.display = "none";
      document.body.classList.remove("modal-open");
    }
  });
});

// Escape key to close
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const modals = document.querySelectorAll(".bike-modal");
    modals.forEach(modal => {
      if (modal.style.display === "flex") {
        modal.style.display = "none";
        document.body.classList.remove("modal-open");
      }
    });
  }
});
// Yamaha R1
function showYamahaR1Modal() { openModal("yamahaR1Modal"); }
function hideYamahaR1Modal() { closeModal("yamahaR1Modal"); }
// Yamaha MT-07
function showYamahaMT07Modal() { openModal("yamahaMT07Modal"); }
function hideYamahaMT07Modal() { closeModal("yamahaMT07Modal"); }

// Yamaha Tenere 700
function showYamahaTenere700Modal() { openModal("yamahaTenere700Modal"); }
function hideYamahaTenere700Modal() { closeModal("yamahaTenere700Modal"); }

// Yamaha R3
function showYamahaR3Modal() { openModal("yamahaR3Modal"); }
function hideYamahaR3Modal() { closeModal("yamahaR3Modal"); }

// Yamaha XSR700
function showYamahaXSR700Modal() { openModal("yamahaXSR700Modal"); }
function hideYamahaXSR700Modal() { closeModal("yamahaXSR700Modal"); }

// Yamaha R7
function showYamahaR7Modal() { openModal("yamahaR7Modal"); }
function hideYamahaR7Modal() { closeModal("yamahaR7Modal"); }



//  === Kawasaki ZX-10R ===
function showKawasakiZx10rModal() { openModal("kawasakiZx10rModal"); }
function hideKawasakiZx10rModal() { closeModal("kawasakiZx10rModal"); }

// === Kawasaki Z650 ===
function showKawasakiZ650Modal() { openModal("kawasakiZ650Modal"); }
function hideKawasakiZ650Modal() { closeModal("kawasakiZ650Modal"); }

// === Kawasaki Versys 650 ===
function showKawasakiVersys650Modal() { openModal("kawasakiVersys650Modal"); }
function hideKawasakiVersys650Modal() { closeModal("kawasakiVersys650Modal"); }

// === Kawasaki Ninja 400 ===
function showKawasakiNinja400Modal() { openModal("kawasakiNinja400Modal"); }
function hideKawasakiNinja400Modal() { closeModal("kawasakiNinja400Modal"); }

// === Kawasaki Z900RS ===
function showKawasakiZ900rsModal() { openModal("kawasakiZ900rsModal"); }
function hideKawasakiZ900rsModal() { closeModal("kawasakiZ900rsModal"); }

// === Kawasaki KLX300 ===
function showKawasakiKlx300Modal() { openModal("kawasakiKlx300Modal"); }
function hideKawasakiKlx300Modal() { closeModal("kawasakiKlx300Modal"); }

// --- Honda CBR1000RR-R Fireblade ---
function showHondaCbr1000Modal() { openModal("hondaCbr1000Modal"); }
function hideHondaCbr1000Modal() { closeModal("hondaCbr1000Modal"); }

// --- Honda CB650R ---
function showHondaCb650rModal() { openModal("hondaCb650rModal"); }
function hideHondaCb650rModal() { closeModal("hondaCb650rModal"); }

// --- Honda Africa Twin CRF1100L ---
function showHondaAfricaTwinModal() { openModal("hondaAfricaTwinModal"); }
function hideHondaAfricaTwinModal() { closeModal("hondaAfricaTwinModal"); }

// --- Honda Rebel 500 ---
function showHondaRebel500Modal() { openModal("hondaCbr500rModal"); }
function hideHondaRebel500Modal() { closeModal("hondaCbr500rModal"); }

// --- Honda Gold Wing ---
function showHondaGoldWingModal() { openModal("hondaRebel1100Modal"); }
function hideHondaGoldWingModal() { closeModal("hondaRebel1100Modal"); }

// --- Honda CRF300L ---
function showHondaCrf300lModal() { openModal("hondaCrf300lModal"); }
function hideHondaCrf300lModal() { closeModal("hondaCrf300lModal"); }