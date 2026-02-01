// CONFIG
const CONFIG = {
  whatsappDigits: "998901234567"
};

// WhatsApp
function wa(text){
  window.open(
    `https://wa.me/${CONFIG.whatsappDigits}?text=${encodeURIComponent(text)}`,
    "_blank"
  );
}

document.getElementById("btnWhatsAppTop")?.addEventListener("click", () => {
  wa("Здравствуйте! Хочу записаться.");
});

// Mobile menu
const burger = document.getElementById("burger");
const mobileNav = document.getElementById("mobileNav");

burger?.addEventListener("click", () => {
  mobileNav.style.display =
    mobileNav.style.display === "block" ? "none" : "block";
});

// Reveal animation
const revealEls = document.querySelectorAll(".reveal");
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if(e.isIntersecting) e.target.classList.add("in");
  });
}, { threshold: 0.15 });

revealEls.forEach(el => io.observe(el));
