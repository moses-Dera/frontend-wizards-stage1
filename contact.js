document.addEventListener("DOMContentLoaded", function() {
  const form = document.querySelector("form");
  const nameInput = document.querySelector('[data-testid="test-contact-name"]');
  const emailInput = document.querySelector('[data-testid="test-contact-email"]');
  const subjectInput = document.querySelector('[data-testid="test-contact-subject"]');
  const messageInput = document.querySelector('[data-testid="test-contact-message"]');

  const nameError = document.querySelector('[data-testid="test-contact-error-name"]');
  const emailError = document.querySelector('[data-testid="test-contact-error-email"]');
  const subjectError = document.querySelector('[data-testid="test-contact-error-subject"]');
  const messageError = document.querySelector('[data-testid="test-contact-error-message"]');
  const successMessage = document.querySelector('[data-testid="test-contact-success"]');

  form.addEventListener("submit", function(event) {
    event.preventDefault();
    let valid = true;

    nameError.textContent = "";
    emailError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";

    // Validate Name
    if (nameInput.value.trim() === "") {
      nameError.textContent = "Full name is required.";
      valid = false;
    }

    // Validate Email
    const emailPattern = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    if (emailInput.value.trim() === "") {
      emailError.textContent = "Email is required.";
      valid = false;
    } else if (!emailPattern.test(emailInput.value.trim())) {
      emailError.textContent = "Enter a valid email (name@example.com).";
      valid = false;
    }

    // Validate Subject
    if (subjectInput.value.trim() === "") {
      subjectError.textContent = "Subject is required.";
      valid = false;
    }

    // Validate Message
    if (messageInput.value.trim() === "") {
      messageError.textContent = "Message is required.";
      valid = false;
    } else if (messageInput.value.trim().length < 10) {
      messageError.textContent = "Message must be at least 10 characters.";
      valid = false;
    }

    if (valid) {
      successMessage.textContent = "✅ Your message has been sent successfully!";
      form.reset();
    }
  });
});
