// start toggle
var themeToggle = document.getElementById("theme-toggle");
var body = document.body;

var moonsvg = `
    <svg id="theme-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-moon">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
    </svg>
`;

var sunsvg = `
    <svg id="theme-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-sun">
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    </svg>
`;

function updateIcon(isDarkMode) {
  if (isDarkMode) {
    themeToggle.innerHTML = sunsvg;
  } else {
    themeToggle.innerHTML = moonsvg;
  }
}

function toggleTheme() {
  body.classList.toggle("dark-mode");
  const isDarkMode = body.classList.contains("dark-mode");

  updateIcon(isDarkMode);
  localStorage.setItem("theme", isDarkMode ? "dark" : "light");
}
var currentTheme = localStorage.getItem("theme");
var prefersDarkScheme = window.matchMedia("(prefers-color-scheme: dark)");
let isDarkMode = false;

if (currentTheme) {
  isDarkMode = currentTheme === "dark";
} else if (prefersDarkScheme.matches) {
  isDarkMode = true;
}
body.classList.toggle("dark-mode", isDarkMode);
updateIcon(isDarkMode);
// end toggle
// customize
document.getElementById("customizeBtn").addEventListener("click", function () {
  this.classList.toggle("active");
});

document.addEventListener("DOMContentLoaded", function () {
  const customizeBtn = document.getElementById("customizeBtn");
  const customizeThemePanel = document.getElementById("customizeThemePanel");
  const closeIcon = document.getElementById("closeIcon");

  // Function to toggle the sidebar
  function toggleSidebar() {
    customizeBtn.classList.toggle("active");
    customizeThemePanel.classList.toggle("active");
  }

  customizeBtn.addEventListener("click", toggleSidebar);

  closeIcon.addEventListener("click", toggleSidebar);
});

colorInputs = document.querySelectorAll('input[type="color"]')
colorInputs.forEach((input) => {
  input.addEventListener("input", function () {
    const colorName = this.dataset.colorName;
    const colorValue = this.value;
    console.log(colorValue)
    document.documentElement.style.setProperty(
      `--${colorName}-color`,
      colorValue
      
    );
    document.documentElement.style.setProperty(
      `--primary-bg`,
      colorValue
      
    );
  });
});
