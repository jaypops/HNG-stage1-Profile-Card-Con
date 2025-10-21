document.addEventListener("DOMContentLoaded", function () {
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const errorMessages = document.querySelectorAll(".error-message");
      errorMessages.forEach((msg) => {
        msg.classList.remove("show");
      });

      const inputs = document.querySelectorAll(".form-control");
      inputs.forEach((input) => {
        input.classList.remove("error");
      });

      const successMessage = document.querySelector(".success-message");
      successMessage.classList.remove("show");

      let isValid = true;

      const nameInput = document.getElementById("full-name");
      if (!nameInput.value.trim()) {
        document
          .querySelector('[data-testid="test-contact-error-name"]')
          .classList.add("show");
        nameInput.classList.add("error");
        isValid = false;
      }

      const emailInput = document.getElementById("email");
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim() || !emailRegex.test(emailInput.value)) {
        document
          .querySelector('[data-testid="test-contact-error-email"]')
          .classList.add("show");
        emailInput.classList.add("error");
        isValid = false;
      }

      const subjectInput = document.getElementById("subject");
      if (!subjectInput.value.trim()) {
        document
          .querySelector('[data-testid="test-contact-error-subject"]')
          .classList.add("show");
        subjectInput.classList.add("error");
        isValid = false;
      }

      const messageInput = document.getElementById("message");
      if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
        document
          .querySelector('[data-testid="test-contact-error-message"]')
          .classList.add("show");
        messageInput.classList.add("error");
        isValid = false;
      }

      if (isValid) {
        successMessage.classList.add("show");
        setTimeout(() => {
          successMessage.classList.remove("show");
        }, 2000);

        contactForm.reset();

        successMessage.scrollIntoView({ behavior: "smooth" });
      }
    });

    const inputs = contactForm.querySelectorAll(".form-control");
    inputs.forEach((input) => {
      input.addEventListener("blur", function () {
        validateField(this);
      });

      input.addEventListener("input", function () {
        if (this.classList.contains("error")) {
          this.classList.remove("error");
          const errorId = this.getAttribute("aria-describedby");
          if (errorId) {
            const errorElement = document.getElementById(errorId);
            if (errorElement) {
              errorElement.classList.remove("show");
            }
          }
        }
      });
    });

    function validateField(field) {
      const value = field.value.trim();
      let isValid = true;
      let errorMessage = "";

      switch (field.id) {
        case "full-name":
          if (!value) {
            isValid = false;
            errorMessage = "Please enter your full name";
          }
          break;

        case "email":
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!value || !emailRegex.test(value)) {
            isValid = false;
            errorMessage = "Please enter a valid email address";
          }
          break;

        case "subject":
          if (!value) {
            isValid = false;
            errorMessage = "Please enter a subject";
          }
          break;

        case "message":
          if (!value || value.length < 10) {
            isValid = false;
            errorMessage = "Message must be at least 10 characters long";
          }
          break;
      }

      if (!isValid) {
        field.classList.add("error");
        const errorId = field.getAttribute("aria-describedby");
        if (errorId) {
          const errorElement = document.getElementById(errorId);
          if (errorElement) {
            errorElement.textContent = errorMessage;
            errorElement.classList.add("show");
          }
        }
      }
    }
  }
});
