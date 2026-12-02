"use strict";

const navButton = document.querySelector(".nav-trigger");
const navigation = document.querySelector("#navigation");
navButton.hidden = false;
function closeNavigation() {
  navButton.setAttribute("aria-expanded", "false");
}
navButton.addEventListener("click", () => {
  navButton.setAttribute("aria-expanded", String(navButton.getAttribute("aria-expanded") !== "true"));
});
navigation.addEventListener("click", closeNavigation);
document.addEventListener("click", (event) => {
  if (!event.target.closest(".nav-wrap")) closeNavigation();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navButton.getAttribute("aria-expanded") === "true") {
    closeNavigation();
    navButton.focus();
  }
});

const teaser = document.querySelector("#project-video");
const playTeaser = document.querySelector(".teaser-play");
teaser.controls = false;
playTeaser.hidden = false;
playTeaser.addEventListener("click", () => {
  teaser.controls = true;
  playTeaser.hidden = true;
  teaser.play().catch(() => { teaser.focus(); });
});

function setupScenePicker(picker, scenes, onChange) {
  const shortcuts = [...picker.querySelectorAll("button[data-evo-choice]")];
  const more = picker.querySelector("select");
  let current = 0;

  function select(index) {
    if (index === current) return;
    const previous = current;
    current = index;
    const active = shortcuts.find(button => Number(button.dataset.evoChoice) === index);
    shortcuts.forEach(button => button.setAttribute("aria-pressed", String(button === active)));
    if (more) {
      more.value = active ? "" : String(index);
      more.classList.toggle("evo-selected", !active);
    }
    onChange(index, previous);
  }

  if (more) {
    const shortcutIndices = shortcuts.map(button => Number(button.dataset.evoChoice));
    scenes.forEach((scene, index) => {
      if (!shortcutIndices.includes(index)) more.add(new Option(scene.label, String(index)));
    });
    more.addEventListener("change", () => select(Number(more.value)));
  }
  shortcuts.forEach(button => button.addEventListener("click", () => select(Number(button.dataset.evoChoice))));
  picker.hidden = false;
}
