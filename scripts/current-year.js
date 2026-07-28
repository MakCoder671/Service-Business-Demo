// Keep the footer year current without having to remember it every January.
const currentYear = document.getElementById("current-year");
const today = new Date();

currentYear.textContent = today.getFullYear();
