
/* =========================================
   01. THEME SYSTEM
========================================= */

const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");


// Retrieve saved theme

let savedTheme = null;

try {
  savedTheme = localStorage.getItem("theme");
} catch (error) {
  console.warn("Theme storage unavailable.");
}


// Detect device preference

const prefersDark = window.matchMedia(
  "(prefers-color-scheme: dark)"
).matches;


// Apply theme

function applyTheme(theme) {

  root.setAttribute("data-theme", theme);

  toggle.textContent = theme === "dark" ? "☀" : "◐";

}


// Set initial theme

applyTheme(
  savedTheme || (prefersDark ? "dark" : "light")
);


// Switch theme when clicked

toggle.addEventListener("click", () => {

  const currentTheme = root.getAttribute("data-theme");

  const nextTheme =
    currentTheme === "dark" ? "light" : "dark";

  applyTheme(nextTheme);

  try {
    localStorage.setItem("theme", nextTheme);
  } catch (error) {
    console.warn("Could not save theme.");
  }

});



/* =========================================
   02. PROJECT FILTER
========================================= */

const chips = document.querySelectorAll(".chip");
const projects = document.querySelectorAll(".project");


// Count projects in each category

function updateFilterCounts() {

  chips.forEach((chip) => {

    const filter = chip.dataset.filter;

    if (filter === "all") {

      const count = document.querySelectorAll(
        ".project"
      ).length;

      const countElement = chip.querySelector("span");

      if (countElement) {
        countElement.textContent = String(count).padStart(2, "0");
      }

    }

  });

}


updateFilterCounts();


// Add filtering functionality

chips.forEach((chip) => {

  chip.addEventListener("click", () => {

    // Remove active state from all filters

    chips.forEach((button) => {
      button.classList.remove("active");
    });


    // Activate selected filter

    chip.classList.add("active");


    // Get selected category

    const filter = chip.dataset.filter;


    // Show matching projects

    projects.forEach((project) => {

      project.hidden =
        filter !== "all" &&
        project.dataset.type !== filter;

    });

  });

});



/* =========================================
   03. FEMINIST VERIFICATION
========================================= */

const ageGate = document.getElementById("age-gate");

const enterButton = document.getElementById("enter-site");
const leaveButton = document.getElementById("leave-site");


// Check whether visitor already entered

try {

  if (sessionStorage.getItem("ageConfirmed") === "true") {

    ageGate.classList.add("hidden");

  }

} catch (error) {

  console.warn("Session storage unavailable.");

}


// Enter archive

enterButton.addEventListener("click", () => {

  try {

    sessionStorage.setItem("ageConfirmed", "true");

  } catch (error) {

    console.warn("Could not save session.");

  }

  ageGate.classList.add("hidden");

});


// Exit archive

leaveButton.addEventListener("click", () => {

  window.location.href = "https://www.google.com";

});



/* =========================================
   04. AUTOMATIC FOOTER YEAR
========================================= */

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();
