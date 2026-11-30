// SpurEatic dark mode toggle (used on every page)

const themeButton = document.getElementById("theme-toggle");

// turns dark mode on or off and updates the button text
function setTheme(isDark) {
  document.body.classList.toggle("dark", isDark);

  if (isDark) {
    themeButton.textContent = "Light mode";
  } else {
    themeButton.textContent = "Dark mode";
  }
}

// use the choice they saved last time, otherwise match their computer's setting
const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
  setTheme(savedTheme === "dark");
} else {
  setTheme(window.matchMedia("(prefers-color-scheme: dark)").matches);
}

// flip the theme when the button is clicked and save it for the other pages
themeButton.addEventListener("click", function () {
  const isDark = !document.body.classList.contains("dark");
  setTheme(isDark);

  if (isDark) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});
