// These dropdowns each control one design data attribute on the page.
const headingStyle = document.getElementById("heading-style");
const bodyStyle = document.getElementById("body-style");
const imageStyle = document.getElementById("image-style");
const navigationStyle = document.getElementById("navigation-style");
const mobileStyle = document.getElementById("mobile-style");
const designStatus = document.getElementById("design-status");

function updateChoice(attributeName, selectedValue, defaultValue) {
  // Default choices do not need extra markup on the html element.
  if (selectedValue === defaultValue) {
    document.documentElement.removeAttribute(attributeName);
  } else {
    document.documentElement.setAttribute(attributeName, selectedValue);
  }

  designStatus.textContent = "Your " + attributeName.replace("data-", "") + " choice is now " + selectedValue + ".";
  // Keep the phone and desktop previews in sync with the main page.
  window.dispatchEvent(new Event("previewchange"));
}

function updateHeadingStyle() {
  updateChoice("data-heading", headingStyle.value, "modern");
}

function updateBodyStyle() {
  updateChoice("data-body", bodyStyle.value, "modern");
}

function updateImageStyle() {
  updateChoice("data-image", imageStyle.value, "soft");
}

function updateNavigationStyle() {
  updateChoice("data-navigation", navigationStyle.value, "clean");
}

function updateMobileStyle() {
  updateChoice("data-mobile", mobileStyle.value, "standard");
}

headingStyle.addEventListener("change", updateHeadingStyle);
bodyStyle.addEventListener("change", updateBodyStyle);
imageStyle.addEventListener("change", updateImageStyle);
navigationStyle.addEventListener("change", updateNavigationStyle);
mobileStyle.addEventListener("change", updateMobileStyle);
