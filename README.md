[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/D2TIbfOf)
# Introduction to Software Systems S26 
## Assignment 2

The assignment is available [here](https://arihant25.github.io/iss-s26-a2/).

[This](https://hackmd.io/tNHsqwNhRoy12Oql-5cpwQ) is where you can ask questions about it, for which you will receive answers [here](https://hackmd.io/KiR2DviZT8OyzNutMPdK9w).

Good luck, have fun!



# ISS Assignment 2

**Name:** Arshia Aggarwal  
**Roll Number:** *2025101147*  
**URL:** https://web.iiit.ac.in/~arshia.aggarwal/
---

## 1. Feature Choices and Implementation

**Group A choice: A2 — Session-Persistent Reading Progress**

I implemented a reading progress bar and a resume prompt, both living in progress.js as an ES module i.e. I used export on the function initReadingProgress() and imported it in about.html using <script type="module">.

On the HTML side, I made one progress bar component just below the navigation bar and one "resumePrompt" box. Basic working is that I am storing window.scrollY (which is the pixels scrolled from the top) in sessionStorage (sessionStorage basically means that it loses its data as soon as I close the tab).

In JavaScript I made a function called updateProgress which basically helps me update the width of the progress bar based on how much I scrolled.How does it do that? it divides window.scrollY by the total scrollable height (scrollHeight - innerHeight) to get a 0–100% value and writes that to progressFill.style.width. To make sure it keeps on listening regularly I implemented this function through a scroll event listener.

As far as the resume prompt is concerned, on page load I first check sessionStorage for a saved scroll value, if one exists, and is greater than 100px I remove the hidden class to show the prompt (the 100px threshold avoids showing it when someone barely scrolled). If I click on resumeBtn it calls window.scrollTo({ top: savedScroll, behavior: 'smooth' }) to smoothly scroll back to the stored height and after that I add "hidden" to classList to make it hidden, whereas if the dismiss button is clicked it simply hides the resume prompt without doing anything.

Last thing I would like to note here is that initially .js file was not executing as I had not opened the html file in a live server.

**Group B choice: B1 — Typed-Text Component**

Since it was given in the assignment I implemented this as a class with a constructor (making it reusable across different programs). In the constructor I am passing two things: first the DOM element where I want to modify the textContent, and after that the config object which includes the set of strings, typingSpeed, eraseSpeed and pauseDuration. 

One important thing I would like to note here is that typingSpeed, eraseSpeed and pauseDuration all signify delay time in ms (I got confused by this sometimes since higher value actually means slower).

Inside the constructor I also initialised three things: wordIndex (which string we are on), charIndex (how many characters are currently showing), and isDeleting (which direction we are moving). After this we call this.type() to start this feature.

The type() function works in 5 phases:
[TYPING] : charIndex < word.length -> stay in TYPING, keep adding characters
[TYPING] : charIndex = word.length -> switch to PAUSING
[PAUSING] : after pauseDuration ms -> switch to DELETING
[DELETING] : charIndex > 0 -> stay in DELETING, keep removing characters
[DELETING] : charIndex = 0 -> advance wordIndex, switch back to TYPING

Each phase calculates the right delay and then calls setTimeout(() => this.type(), speed) so that the function keeps scheduling itself recursively.
Finally I have a DOMContentLoaded event listener waiting for the page to load, it takes the #typing element, and passes it into TypedText(el, config). After that the constructor runs type() and it just keeps going infinitely since every call always schedules the next one (as discussed above).


---

## 2. Typographic Pairing and Justification

Display font: Orbitron
Body font: Share Tech Mono

I wanted the site to feel technical and codey so I did a bit of research into various fonts and I came accross these two possible ones. Orbitron fits that perfectly for headings: it is geometric, futuristic, and has that technical feel to it. Share Tech Mono on the other hand is a monospaced font which naturally gives off terminal vibes, and I used it for all the body text and labels.

In my opinion the reason this pairing works is that both fonts have prettu similar geometry and structure so they don't clash, but they contrast enough in weight and size to keep the hierarchy clear. Orbitron handles the big headings and Share Tech Mono handles everything else. I think they work very well together and look clear and coherent on the site.

On a side note I was pretty reluctant to use monospaced type of text as most sites avoid monospaced for body text because it can feel hard to read, but here it actually looks good as every line of text ended up looking slightly like a python code output!

---

## 3. Animation Justifications

**Hero entrance sequence**

My name, branch label and the typed text all appear using a fadeSlideUp animation at 0s, 0.4s and 1s delays respectively. What this animation does is take the element from opacity 0 and translateY(30px) to opacity 1 and translateY(0) with an ease curve i.e it slides up and fades in at the same time rather than just popping into existence.

animation-fill-mode: both is doing two things here : forwards keeps the element on screen after the animation finishes (otherwise it would go back to being invisible), and backwards makes sure it doesn't flicker into view before its delay is up (it holds the starting state during the wait).

My justification for the stagger is that I wanted anyone opening my site to see things in a specific order: name first, then branch label, then the typed text. Without the delays everything would just appear at once and it would feel like a content dump, whereas the stagger naturally guides the eye through the page in exactly the order I intended.

**Scroll-triggered timeline cards**

I used this for my timeline and the way Intersection Observer works is that you give it a list of elements to watch and a threshold value. The threshold I used is 0.3 (meaning the callback fires when 30% of the element has entered the viewport). The callback receives an array of entries (one per observed element) and for each one checks entry.isIntersecting if true, the element is currently crossing the threshold, so I add the .show class to it.

I also handled prefers-reduced-motion in style.css, inside that media query timeline items are set to opacity: 1, transform: none and transition: none immediately, so users who have the reduce motion setting enabled on their OS just see all the content at once with no animation at all.


**Project card hover lift**

On hover, project cards lift 6 px and their border transitions to `--accent1` and the easing is done through `ease`. The lift are interactive as these cards are selectable objects, not static text plus the simultaneous border colour change to pink gives a second layer to it's interactiveness.

**Typed-text cursor in Home Page**

The blinking cursor `█` is done using @keyframes blink. It is added after the typed text via the #typing::after. The keyframe just sets opacity to 0 at the 50% mark (which means it's visible for the first half of each cycle and invisible for the second half, creating the blink effect). 

Note I did not use any fade or ease here as the hard instant blink replicates how a real CLI cursor actually behaves.

---

## 4. Screenshots


**W3C HOME Page Validation**  
![W3C Validation](screenshots/html_home.png)

**W3C ABOUT Page Validation**  
![W3C Validation](screenshots/html_about.png)

**W3C CONTACT Page Validation**  
![W3C Validation](screenshots/html_contact.png)

**W3C PROJECT Page Validation**  
![W3C Validation](screenshots/html_project.png)

**Lighthouse Audit About**  
![Lighthouse](screenshots/audit.png)

**Lighthouse Audit Home**  
![Lighthouse](screenshots/home_audit.png)

**Lighthouse Audit Contact**  
![Lighthouse](screenshots/contact_audit.png)

**Lighthouse Audit Project**  
![Lighthouse](screenshots/project_audit.png)

**WCAG Contrast — Dark Theme**  
![WCAG Dark](screenshots/dark.png)

**WCAG Contrast — Light Theme**  
![WCAG Light](screenshots/light.png)

