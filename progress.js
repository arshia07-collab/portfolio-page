
console.log("progress loaded");

export function initReadingProgress() {
  const progressFill = document.getElementById("progressFill");
  const prompt = document.getElementById("resumePrompt");
  const resumeBtn = document.getElementById("resumeBtn");
  const dismissBtn = document.getElementById("dismissBtn");

  const savedScroll = sessionStorage.getItem("aboutScroll");

  if (savedScroll && parseInt(savedScroll) > 100) {
    prompt.classList.remove("hidden");
  }

  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = (scrollTop / docHeight) * 100;
    progressFill.style.width = progress + "%";

    sessionStorage.setItem("aboutScroll", scrollTop);
  }

  window.addEventListener("scroll", updateProgress);
  updateProgress();

  resumeBtn.addEventListener("click", () => {
    window.scrollTo({
      top: parseInt(savedScroll),
      behavior: "smooth"
    });
    prompt.classList.add("hidden");
  });

  dismissBtn.addEventListener("click", () => {
    prompt.classList.add("hidden");
  });
}