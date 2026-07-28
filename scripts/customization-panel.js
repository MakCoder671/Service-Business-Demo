// Everything used by the customization drawer lives up here.
const previewButton = document.getElementById("color-preview-button");
const colorDrawer = document.getElementById("color-drawer");
const drawerClose = document.getElementById("drawer-close");
const drawerOverlay = document.getElementById("drawer-overlay");
const brandMatchLink = document.getElementById("brand-match-link");
const drawerTabs = document.querySelectorAll(".drawer-tab");
const tabPanels = document.querySelectorAll(".tab-panel");

function openCustomizationPanel() {
  // Show the drawer, lock the page behind it, and move focus inside.
  colorDrawer.classList.add("drawer-is-open");
  drawerOverlay.classList.add("drawer-is-open");
  document.body.classList.add("drawer-open");
  previewButton.setAttribute("aria-expanded", "true");
  colorDrawer.setAttribute("aria-hidden", "false");
  colorDrawer.removeAttribute("inert");
  drawerClose.focus();
}

function closeCustomizationPanel() {
  // Put the page back the way it was and return focus to the opener.
  colorDrawer.classList.remove("drawer-is-open");
  drawerOverlay.classList.remove("drawer-is-open");
  document.body.classList.remove("drawer-open");
  previewButton.setAttribute("aria-expanded", "false");
  colorDrawer.setAttribute("aria-hidden", "true");
  colorDrawer.setAttribute("inert", "");
  previewButton.focus();
}

function changeDrawerTab(event) {
  const selectedTab = event.currentTarget;
  const panelName = selectedTab.getAttribute("aria-controls");

  // Reset both tabs, then turn on the one that was clicked.
  drawerTabs.forEach(function (tab) {
    tab.classList.remove("active");
    tab.setAttribute("aria-selected", "false");
  });

  tabPanels.forEach(function (panel) {
    panel.hidden = true;
  });

  selectedTab.classList.add("active");
  selectedTab.setAttribute("aria-selected", "true");
  document.getElementById(panelName).hidden = false;
}

function closePanelWithEscape(event) {
  // Escape should only do something while the drawer is actually open.
  const panelIsOpen = colorDrawer.classList.contains("drawer-is-open");

  if (panelIsOpen) {
    if (event.key === "Escape") {
      closeCustomizationPanel();
    }
  }
}

previewButton.addEventListener("click", openCustomizationPanel);
drawerClose.addEventListener("click", closeCustomizationPanel);
drawerOverlay.addEventListener("click", closeCustomizationPanel);
brandMatchLink.addEventListener("click", closeCustomizationPanel);
document.addEventListener("keydown", closePanelWithEscape);

drawerTabs.forEach(function (tab) {
  tab.addEventListener("click", changeDrawerTab);
});
