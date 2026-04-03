document.addEventListener("DOMContentLoaded", () => {

  const btn = document.getElementById("themeToggle");

  const root = document.documentElement; 

  const saved = localStorage.getItem("theme");

  if (saved === "light") {
    root.classList.add("light");
  }

  btn.setAttribute("aria-label", root.classList.contains("light") ? "Switch to dark theme" : "Switch to light theme");

  btn.addEventListener("click", () => {

    root.classList.toggle("light");

    const theme = root.classList.contains("light")
      ? "light"
      : "dark";

    localStorage.setItem("theme", theme);
    btn.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
  });

});