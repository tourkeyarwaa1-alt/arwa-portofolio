document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const filterButtons = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll("[data-category]");

  if (filterButtons.length && cards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        cards.forEach((card) => {
          const match = filter === "all" || card.dataset.category === filter;
          card.style.display = match ? "flex" : "none";
        });
      });
    });
  }

  const faqButtons = document.querySelectorAll(".faq-question");
  faqButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      if (item) {
        item.classList.toggle("open");
      }
    });
  });

  const form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameInput = document.querySelector("#name");
      const emailInput = document.querySelector("#email");
      const messageInput = document.querySelector("#message");
      const nameError = document.querySelector("#name-error");
      const emailError = document.querySelector("#email-error");
      const messageError = document.querySelector("#message-error");
      const successMsg = document.querySelector("#form-success");

      nameError.textContent = "";
      emailError.textContent = "";
      messageError.textContent = "";
      successMsg.textContent = "";

      let valid = true;
      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const messageVal = messageInput.value.trim();

      if (nameVal.length < 2) {
        nameError.textContent = "Please enter your name (at least 2 characters).";
        valid = false;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        emailError.textContent = "Please enter a valid email address.";
        valid = false;
      }

      if (messageVal.length < 10) {
        messageError.textContent = "Please write at least 10 characters.";
        valid = false;
      }

      if (!valid) return;

      const saved = JSON.parse(localStorage.getItem("portfolio_messages") || "[]");
      saved.push({
        name: nameVal,
        email: emailVal,
        message: messageVal,
        createdAt: new Date().toISOString()
      });
      localStorage.setItem("portfolio_messages", JSON.stringify(saved));

      form.reset();
      successMsg.textContent = "Your message has been saved and submitted.";
    });
  }
});
