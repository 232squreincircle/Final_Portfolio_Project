const contactForm = document.getElementById("contact-form");
const contactAddress = document.getElementById("contact-address");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const fields = new FormData(contactForm);
  const subject = fields.get("subject").trim();
  const message = fields.get("message").trim().replace(/\r\n|\r|\n/g, "\r\n");
  const body = [
    "Hello Kevin,",
    "",
    message,
    "",
    "Best regards,",
    fields.get("name-title").trim(),
    fields.get("email").trim()
  ].join("\r\n");

  window.location.href = `${contactAddress.href}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

contactForm.hidden = false;
