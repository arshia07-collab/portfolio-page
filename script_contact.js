
document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("contactForm");
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  const msg = document.getElementById("formMsg");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); 

    let valid = true;
    msg.textContent = "";

   
    if (name.value.trim().length < 3) {
      showError(name, "Name must be at least 3 characters");
      valid = false;
    } else {
      clearError(name);
    }

    if (!validateEmail(email.value)) {
      showError(email, "Enter a valid email");
      valid = false;
    } else {
      clearError(email);
    }

    
    if (message.value.trim().length < 10) {
      showError(message, "Message too short");
      valid = false;
    } else {
      clearError(message);
    }

    
    if (valid) {
      msg.textContent = "✓ Message sent successfully!";
      msg.style.color = "#23bd08fb";

      form.reset();
    }
  });

});


function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}


function showError(input, message) {
  input.style.borderColor = "red";
  input.setAttribute("aria-invalid", "true");

  const error = input.nextElementSibling;
  error.textContent = message;
  error.style.color = "red";
}

function clearError(input) {
  input.style.borderColor = "";
  input.setAttribute("aria-invalid", "false");

  const error = input.nextElementSibling;
  error.textContent = "";
}