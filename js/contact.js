import { showToast } from "./toast.js";

export function initContact() {
  document.querySelectorAll("[data-copy-target]").forEach((copyBtn) => {
    const targetId = copyBtn.getAttribute("data-copy-target");
    const targetEl = targetId ? document.getElementById(targetId) : null;
    if (!targetEl) return;

    copyBtn.addEventListener("click", async () => {
      const value = targetEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied ${value} to clipboard`);
      } catch {
        const helper = document.createElement("textarea");
        helper.value = value;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
        showToast(`Copied ${value} to clipboard`);
      }

      const label = copyBtn.querySelector("span");
      if (label) {
        label.textContent = "Copied!";
        setTimeout(() => {
          label.textContent = "Copy";
        }, 1800);
      }
    });
  });

  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");

  function setFieldError(fieldId, errorId, message) {
    const field = document.getElementById(fieldId);
    const errorEl = document.getElementById(errorId);
    if (!field || !errorEl) return;
    field.closest(".form-group").classList.toggle("invalid", Boolean(message));
    errorEl.textContent = message;
  }

  if (!contactForm) return;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    let valid = true;

    if (name.length < 2) {
      setFieldError("name", "nameError", "Please enter your name.");
      valid = false;
    } else setFieldError("name", "nameError", "");

    if (!emailPattern.test(email)) {
      setFieldError("email", "emailError", "Please enter a valid email address.");
      valid = false;
    } else setFieldError("email", "emailError", "");

    if (subject.length < 3) {
      setFieldError("subject", "subjectError", "Please add a short subject.");
      valid = false;
    } else setFieldError("subject", "subjectError", "");

    if (message.length < 10) {
      setFieldError("message", "messageError", "Message should be at least 10 characters.");
      valid = false;
    } else setFieldError("message", "messageError", "");

    if (!valid) {
      formStatus.className = "form-status error";
      formStatus.textContent = "Please review the highlighted fields above.";
      return;
    }

    const label = submitBtn.querySelector(".btn-label");
    submitBtn.disabled = true;
    if (label) label.textContent = "Sending...";
    formStatus.className = "form-status";
    formStatus.textContent = "";

    setTimeout(() => {
      submitBtn.disabled = false;
      if (label) label.textContent = "Send Message";
      contactForm.reset();
      formStatus.className = "form-status success";
      formStatus.textContent = "Thanks! Your message was validated and captured locally (connect a form endpoint to send emails).";
      showToast("Message sent successfully!");
    }, 650);
  });

  ["name", "email", "subject", "message"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", () => setFieldError(id, `${id}Error`, ""));
  });
}
