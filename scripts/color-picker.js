// Grab the palette choices once so the click handler stays nice and simple.
const paletteButtons = document.querySelectorAll(".palette-button");
const paletteStatus = document.getElementById("palette-status");

function selectPalette(event) {
  const selectedButton = event.currentTarget;
  const selectedPalette = selectedButton.getAttribute("data-palette");
  const selectedName = selectedButton.querySelector("span:nth-child(2)").textContent;

  // Coastal is the default palette, so it does not need a data attribute.
  if (selectedPalette === "coastal") {
    document.documentElement.removeAttribute("data-theme");
  } else {
    document.documentElement.setAttribute("data-theme", selectedPalette);
  }

  // Clear the old choice before highlighting the new one.
  paletteButtons.forEach(function (button) {
    button.classList.remove("selected");
    button.setAttribute("aria-pressed", "false");
  });

  selectedButton.classList.add("selected");
  selectedButton.setAttribute("aria-pressed", "true");
  paletteStatus.textContent = selectedName + " is currently selected.";
  // Let both preview frames know they should match this choice too.
  window.dispatchEvent(new Event("previewchange"));
}

paletteButtons.forEach(function (button) {
  button.addEventListener("click", selectPalette);
});
