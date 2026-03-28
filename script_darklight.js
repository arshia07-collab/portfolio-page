document.addEventListener("DOMContentLoaded", () => {

  const btn = document.getElementById("themeToggle");

  const root = document.documentElement; 

  const saved = localStorage.getItem("theme");

  if (saved === "light") {
    root.classList.add("light");
  }

  btn.addEventListener("click", () => {

    root.classList.toggle("light");

    const theme = root.classList.contains("light")
      ? "light"
      : "dark";

    localStorage.setItem("theme", theme);
  });

});