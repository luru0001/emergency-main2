const toggleBtn = document.getElementById("theme-toggle");

// Load previous theme
if (localStorage.getItem("theme") === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
  toggleBtn.textContent = "Light mode";
}

toggleBtn.addEventListener("click", () => {
  const currentTheme = document.documentElement.getAttribute("data-theme");

  if (currentTheme === "dark") {
    document.documentElement.removeAttribute("data-theme");
    toggleBtn.textContent = "Dark mode";
    localStorage.setItem("theme", "light");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    toggleBtn.textContent = "Light mode";
    localStorage.setItem("theme", "dark");
  }
});
