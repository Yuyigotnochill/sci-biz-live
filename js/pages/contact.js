/*
  What this controls: the Contact page behavior (contact details, map, message form, validation, sending).
  Edit this when: you change what the contact form does. Rules are in form-validation.js, sending is in register-api.js.
  Details (email, phone, address, map link, social links) come from /js/data/event-config.js.
*/

import { eventConfig } from "../data/event-config.js";
import { validateName, validateEmail, validateMessage } from "../components/form-validation.js";
import { submitRegistration } from "../components/register-api.js";
import { escapeHtml as esc } from "../core/escape-html.js";

const form = document.querySelector("[data-form]");
const successBox = document.querySelector("[data-success]");
const successTitle = document.querySelector("[data-success-title]");
const demoNote = document.querySelector("[data-demo-note]");
const alertBox = document.querySelector("[data-form-alert]");
const submitBtn = document.querySelector("[data-submit]");
const submitLabel = submitBtn.querySelector(".btn__label");
const honeypot = document.querySelector("[data-honeypot]");
const anotherBtn = document.querySelector("[data-send-another]");
const infoBox = document.querySelector("[data-contact-info]");
const mapBox = document.querySelector("[data-map]");

const fields = {
  name: { input: document.getElementById("contact-name"), validate: validateName },
  email: { input: document.getElementById("contact-email"), validate: validateEmail },
  message: { input: document.getElementById("contact-message"), validate: validateMessage },
};

let submitting = false;

/* ---------- Contact details ---------- */

function renderInfo() {
  const { contact, venue, social } = eventConfig;
  const links = Object.entries(social).filter(([, url]) => /^https?:\/\//i.test(url));
  const cap = (text) => text.charAt(0).toUpperCase() + text.slice(1);

  const rows = [
    [
      "Email",
      contact.email ? `<a href="mailto:${esc(contact.email)}">${esc(contact.email)}</a>` : "To be announced",
    ],
    [
      "Phone",
      contact.phone
        ? `<a href="tel:${esc(contact.phone.replace(/\s+/g, ""))}">${esc(contact.phone)}</a>`
        : "To be announced",
    ],
    ["Address", esc(venue.address || venue.name)],
    [
      "Social",
      links.length
        ? links
            .map(([name, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(cap(name))}</a>`)
            .join(" · ")
        : "Social pages launching soon",
    ],
  ];

  infoBox.innerHTML = rows
    .map(
      ([label, valueHtml]) => `
        <div class="panel contact-item">
          <p class="contact-item__label">${esc(label)}</p>
          <p class="contact-item__value">${valueHtml}</p>
        </div>`
    )
    .join("");
}

function renderMap() {
  const url = eventConfig.venue.mapEmbedUrl || "";
  if (/^https:\/\/www\.google\.com\/maps\/embed/i.test(url)) {
    const frame = document.createElement("iframe");
    frame.src = url;
    frame.title = `Map of ${eventConfig.venue.name}`;
    frame.loading = "lazy";
    frame.referrerPolicy = "no-referrer-when-downgrade";
    frame.allowFullscreen = true;
    mapBox.replaceChildren(frame);
  } else {
    mapBox.innerHTML = '<p class="contact-map__empty">Map coming soon</p>';
  }
}

/* ---------- Form helpers ---------- */

function showError(key, message) {
  const { input } = fields[key];
  document.getElementById(`err-${key}`).textContent = message;
  input.setAttribute("aria-invalid", "true");
}

function clearError(key) {
  const { input } = fields[key];
  document.getElementById(`err-${key}`).textContent = "";
  input.removeAttribute("aria-invalid");
}

function showAlert(message) {
  alertBox.textContent = message;
  alertBox.hidden = false;
}

function hideAlert() {
  alertBox.hidden = true;
  alertBox.textContent = "";
}

function setLoading(isLoading) {
  submitting = isLoading;
  submitBtn.disabled = isLoading;
  submitBtn.dataset.loading = String(isLoading);
  submitBtn.setAttribute("aria-busy", String(isLoading));
  submitLabel.textContent = isLoading ? "Sending…" : "Send message";
}

function showSuccess(isDemo) {
  demoNote.hidden = !isDemo;
  form.hidden = true;
  successBox.hidden = false;
  successTitle.focus({ preventScroll: true });
}

function resetForm() {
  form.reset();
  Object.keys(fields).forEach(clearError);
  hideAlert();
  successBox.hidden = true;
  form.hidden = false;
  fields.name.input.focus();
}

/* ---------- Events ---------- */

Object.entries(fields).forEach(([key, field]) => {
  field.input.addEventListener("input", () => {
    if (field.input.getAttribute("aria-invalid") === "true" && field.validate(field.input.value).ok) {
      clearError(key);
    }
  });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (submitting) return;
  hideAlert();

  const values = {};
  let firstInvalid = null;

  Object.entries(fields).forEach(([key, field]) => {
    const result = field.validate(field.input.value);
    if (result.ok) {
      clearError(key);
      values[key] = result.value;
    } else {
      showError(key, result.error);
      if (!firstInvalid) firstInvalid = field.input;
    }
  });

  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  // Bots fill the hidden field. Pretend it worked, but send nothing.
  if (honeypot && honeypot.value) {
    showSuccess(false);
    return;
  }

  const payload = {
    type: "contact",
    name: values.name,
    email: values.email,
    message: values.message,
    submittedAt: new Date().toISOString(),
    source: "website",
  };

  setLoading(true);
  try {
    const result = await submitRegistration(payload, eventConfig.registerEndpoint);
    showSuccess(result.demo);
  } catch (error) {
    console.error("[SCI-BIZ] contact message failed:", error);
    showAlert("We couldn't send your message. Check your internet connection and try again.");
  } finally {
    setLoading(false);
  }
});

anotherBtn.addEventListener("click", resetForm);

renderInfo();
renderMap();