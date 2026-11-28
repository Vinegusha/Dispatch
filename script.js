// Replace these paths with your own artwork files.
const characterImages = {
  hybrid: { src: "images/hybrid-placeholder.png", alt: "Character portrait — hybrid form" },
  monster: { src: "images/monster-placeholder.png", alt: "Character reference — monster form" }
};

const portrait = document.getElementById("portrait-image");
const imageButtons = [...document.querySelectorAll(".image-tabs button")];
const imageOrder = ["hybrid", "monster"];
let currentImage = 0;

function showImage(name) {
  const item = characterImages[name];
  portrait.src = item.src;
  portrait.alt = item.alt;
  currentImage = imageOrder.indexOf(name);
  imageButtons.forEach(button => button.classList.toggle("active", button.dataset.image === name));
}
imageButtons.forEach(button => button.addEventListener("click", () => showImage(button.dataset.image)));
document.getElementById("previous-image").addEventListener("click", () => showImage(imageOrder[(currentImage + imageOrder.length - 1) % imageOrder.length]));
document.getElementById("next-image").addEventListener("click", () => showImage(imageOrder[(currentImage + 1) % imageOrder.length]));

// General / Database tabs
document.querySelectorAll(".info-tabs button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".info-tabs button").forEach(item => item.classList.toggle("selected", item === button));
    document.querySelectorAll(".info-panel").forEach(panel => panel.classList.remove("active"));
    document.getElementById(`${button.dataset.panel}-panel`).classList.add("active");
  });
});

// Expand/collapse the information categories in the profile card.
document.querySelectorAll(".info-heading").forEach(button => {
  button.addEventListener("click", () => button.classList.toggle("collapsed"));
});
