// Cache the preview controls and frames so they are easy to reuse below.
const desktopPreviewButton = document.getElementById("desktop-preview-button");
const mobilePreviewButton = document.getElementById("mobile-preview-button");
const mobilePreviewModal = document.getElementById("mobile-preview-modal");
const mobilePreviewBackdrop = document.getElementById("mobile-preview-backdrop");
const mobilePreviewClose = document.getElementById("mobile-preview-close");
const previewTitle = document.getElementById("mobile-preview-title");
const mobilePreviewFrame = document.getElementById("mobile-preview-frame");
const desktopPreviewFrame = document.getElementById("desktop-preview-frame");
const phoneFrame = document.getElementById("phone-frame");
const desktopFrame = document.getElementById("desktop-frame");
const desktopPreviewCanvas = document.getElementById("desktop-preview-canvas");
const phoneSizeButtons = document.querySelectorAll("[data-phone-width]");
let lastPreviewButton = mobilePreviewButton;

// These are the customization choices copied into each preview frame.
const previewAttributes = [
  "data-theme",
  "data-heading",
  "data-body",
  "data-image",
  "data-navigation",
  "data-mobile"
];

function markInsideResponsivePreview() {
  // Hide preview-only controls when this page is already inside a frame.
  if (window.self !== window.top) {
    document.documentElement.classList.add("preview-inside-frame");
  }
}

function syncOnePreview(previewFrame) {
  const previewDocument = previewFrame.contentDocument;

  // The frame may not have finished loading yet, which is fine.
  if (previewDocument === null) {
    return;
  }

  const previewRoot = previewDocument.documentElement;

  previewAttributes.forEach(function (attributeName) {
    const selectedValue = document.documentElement.getAttribute(attributeName);

    if (selectedValue === null) {
      previewRoot.removeAttribute(attributeName);
    } else {
      previewRoot.setAttribute(attributeName, selectedValue);
    }
  });
}

function syncPreviewChoices() {
  syncOnePreview(mobilePreviewFrame);
  syncOnePreview(desktopPreviewFrame);
}

function showPreviewModal() {
  mobilePreviewModal.hidden = false;
  document.body.classList.add("mobile-modal-open");
  mobilePreviewClose.focus();
}

function openMobilePreview() {
  lastPreviewButton = mobilePreviewButton;
  showPreviewModal();
  mobilePreviewModal.classList.remove("desktop-view-active");
  phoneFrame.hidden = false;
  desktopFrame.hidden = true;
  previewTitle.textContent = "Mobile view";
  desktopPreviewButton.classList.remove("active");
  mobilePreviewButton.classList.add("active");

  if (mobilePreviewFrame.getAttribute("src") === null) {
    mobilePreviewFrame.setAttribute("src", "index.html?preview=mobile");
  } else {
    syncOnePreview(mobilePreviewFrame);
  }
}

function sizeDesktopPreview() {
  // Scale the fixed desktop canvas down until it fits the available screen.
  const desktopWidth = 1180;
  const desktopHeight = 720;
  const availableWidth = window.innerWidth - 32;
  const availableHeight = window.innerHeight - 165;
  const widthScale = availableWidth / desktopWidth;
  const heightScale = availableHeight / desktopHeight;
  let previewScale = Math.min(widthScale, heightScale);

  if (previewScale > 1) {
    previewScale = 1;
  }

  desktopPreviewCanvas.style.width = desktopWidth * previewScale + "px";
  desktopPreviewCanvas.style.height = desktopHeight * previewScale + "px";
  desktopPreviewFrame.style.transform = "scale(" + previewScale + ")";
  desktopFrame.style.width = desktopWidth * previewScale + "px";
}

function openDesktopPreview() {
  lastPreviewButton = desktopPreviewButton;
  showPreviewModal();
  mobilePreviewModal.classList.add("desktop-view-active");
  phoneFrame.hidden = true;
  desktopFrame.hidden = false;
  previewTitle.textContent = "Desktop view";
  mobilePreviewButton.classList.remove("active");
  desktopPreviewButton.classList.add("active");
  sizeDesktopPreview();

  if (desktopPreviewFrame.getAttribute("src") === null) {
    desktopPreviewFrame.setAttribute("src", "index.html?preview=desktop");
  } else {
    syncOnePreview(desktopPreviewFrame);
  }
}

function closeResponsivePreview() {
  mobilePreviewModal.hidden = true;
  document.body.classList.remove("mobile-modal-open");
  mobilePreviewButton.classList.remove("active");
  desktopPreviewButton.classList.remove("active");
  lastPreviewButton.focus();
}

function changePhoneSize(event) {
  // The CSS variable lets one phone frame handle all three size buttons.
  const selectedButton = event.currentTarget;
  const selectedWidth = selectedButton.getAttribute("data-phone-width");

  phoneSizeButtons.forEach(function (button) {
    button.classList.remove("selected");
  });

  selectedButton.classList.add("selected");
  phoneFrame.style.setProperty("--phone-width", selectedWidth + "px");
}

function closePreviewWithEscape(event) {
  if (mobilePreviewModal.hidden === false) {
    if (event.key === "Escape") {
      closeResponsivePreview();
    }
  }
}

function resizeOpenDesktopPreview() {
  if (mobilePreviewModal.hidden === false) {
    if (desktopFrame.hidden === false) {
      sizeDesktopPreview();
    }
  }
}

markInsideResponsivePreview();
mobilePreviewButton.addEventListener("click", openMobilePreview);
desktopPreviewButton.addEventListener("click", openDesktopPreview);
mobilePreviewClose.addEventListener("click", closeResponsivePreview);
mobilePreviewBackdrop.addEventListener("click", closeResponsivePreview);
mobilePreviewFrame.addEventListener("load", syncPreviewChoices);
desktopPreviewFrame.addEventListener("load", syncPreviewChoices);
window.addEventListener("previewchange", syncPreviewChoices);
window.addEventListener("resize", resizeOpenDesktopPreview);
document.addEventListener("keydown", closePreviewWithEscape);

phoneSizeButtons.forEach(function (button) {
  button.addEventListener("click", changePhoneSize);
});
