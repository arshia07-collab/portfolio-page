class TypedText {
  constructor(element, config) {
    this.el = element;

    this.strings = config.strings;
    this.typingSpeed = config.typingSpeed;
    this.eraseSpeed = config.eraseSpeed;
    this.pauseDuration = config.pauseDuration;

    this.wordIndex = 0;
    this.charIndex = 0;
    this.isDeleting = false;

    this.type();
  }

  type() {
    const currentWord = this.strings[this.wordIndex];

    if (this.isDeleting) {
      this.charIndex--;
    } else {
      this.charIndex++;
    }

    this.el.textContent = currentWord.substring(0, this.charIndex);

    let speed;

    if (!this.isDeleting && this.charIndex === currentWord.length) {
      this.isDeleting = true;
      speed = this.pauseDuration;
    } 
    else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.wordIndex = (this.wordIndex + 1) % this.strings.length;
      speed = this.typingSpeed;
    } 
    else {
      speed = this.isDeleting ? this.eraseSpeed : this.typingSpeed;
    }

    setTimeout(() => {
      this.type();
    }, speed);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const el = document.getElementById("typing");

  el.setAttribute("aria-live", "polite"); 
  el.setAttribute("aria-label", "Rotating description");

  new TypedText(el, {
    strings: [
      "Occasional Coder...",
      "Binge Watcher...",
      "Coffee Addict...",
      "Sports Enthusiast...",
      "Avid Reader..."
    ],
    typingSpeed: 150,
    eraseSpeed: 100,
    pauseDuration: 1200
  });
});