const items = document.querySelectorAll(".timeline-item");

items.forEach((item) => {
  item.addEventListener("click", () => {

    const isActive = item.classList.contains("active");

    items.forEach((i) => {
      i.classList.remove("active");
      i.querySelector(".extra").classList.remove("show");

      const btn = i.querySelector(".toggle");
      btn.textContent = "+";
      btn.setAttribute("aria-expanded", "false");
    });

    if (isActive) return;

    item.classList.add("active");
    item.querySelector(".extra").classList.add("show");

    const btn = item.querySelector(".toggle");
    btn.textContent = "-";
    btn.setAttribute("aria-expanded", "true");
  });
});