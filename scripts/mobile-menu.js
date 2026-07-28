// The mobile menu only needs a button and the main navigation list.
const menuButton = document.getElementById("menu-button");
const mainNavigation = document.getElementById("main-navigation");

function openOrCloseMenu() {
  // Use the menu class as the single source of truth for open or closed.
  const menuIsOpen = mainNavigation.classList.contains("menu-is-open");

  if (menuIsOpen) {
    mainNavigation.classList.remove("menu-is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "Menu";
  } else {
    mainNavigation.classList.add("menu-is-open");
    menuButton.setAttribute("aria-expanded", "true");
    menuButton.textContent = "Close";
  }
}

function closeMenuAfterLinkClick() {
  // Close the dropdown after a visitor picks a section.
  mainNavigation.classList.remove("menu-is-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "Menu";
}

menuButton.addEventListener("click", openOrCloseMenu);

const navigationLinks = mainNavigation.querySelectorAll("a");

navigationLinks.forEach(function (link) {
  link.addEventListener("click", closeMenuAfterLinkClick);
});
