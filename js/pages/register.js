/*
  What this controls: the Register page behavior (prefill from card, theme switch, validation, submit, success screen).
  Edit this when: you change what the form does. Rules are in form-validation.js, sending is in register-api.js.
*/

import { eventConfig } from "../data/event-config.js";
import { scienceCategories } from "../data/science-categories.js";
import { businessCategories } from "../data/business-categories.js";
import {
  validateName,
  validateInstitution,
  validateCategory,
  validatePhone,
} from "../components/form-validation.js";
import { submitRegistration } from "../components/register-api.js";
import { escapeHtml as esc } from "../core/escape-html.js";

const allCategories = [...scienceCategories, ...businessCategories];
const STORAGE_KEY = "scibiz:registrations";
const params = new URLSearchParams(window.location.search);

const form = document.querySelector("[data-form]");
const successBox = document.querySelector("[data-success]");
const successTitle = document.querySelector("[data-success-title]");
const summaryEl = document.querySelector("[data-summary]");
const demoNote = document.querySelector("[data-demo-note]");
const alertBox = document.querySelector("[data-form-alert]");
const submitBtn = document.querySelector("[data-submit]");
const submitLabel = submitBtn.querySelector(".btn__label");
const categorySelect = document.getElementById("reg-category");
const categoryHint = document.querySelector("[data-category-hint]");
const honeypot = document.querySelector("[data-honeypot]");
const registerAnotherBtn = document.querySelector("[data-register-another]");

const fields = {
  name: { input: document.getElementById("reg-name"), validate: validateName },
  institution: { input: document.getElementById("reg-institution"), validate: validateInstitution },
  category: { input: categorySelect, validate: (value) => validateCategory(value, allCategories) },
  phone: { input: document.getElementById("reg-phone"), validate: validatePhone },
};

let submitting = false;
let duplicateWarned = false;

/* ---------- Theme + category dropdown ---------- */

function applyTheme(wing) {
  const theme = wing === "science" || wing === "business" ? wing : "home";
  document.documentElement.setAttribute("data-theme", theme);
}

function buildCategoryOptions() {
  const group = (label, list) =>
    `<optgroup label="${esc(label)}">${list
      .map((category) => `<option value="${esc(category.id)}">${esc(category.name)}</option>`)
      .join("")}</optgroup>`;

  categorySelect.innerHTML =
    `<option value="">Select a category…</option>` +
    group("Science & Tech", scienceCategories) +
    group("Business", businessCategories);
}

function updateCategoryHint() {
  const category = allCategories.find((item) => item.id === categorySelect.value);
  if (category) {
    const wingName = category.wing === "science" ? "Science & Tech" : "Business";
    categoryHint.textContent = `${wingName} · Team size ${category.teamSize} · ${category.compulsory ? "Compulsory" : "Optional"}`;
    applyTheme(category.wing);
  } else {
    categoryHint.textContent = "Pick one category per registration. Want more? Just register again.";
    applyTheme(params.get("wing"));
  }
}

/* ---------- Errors and alerts ---------- */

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

function showAlert(message, type = "error") {
  alertBox.textContent = message;
  alertBox.classList.toggle("form__alert--warn", type === "warn");
  alertBox.hidden = false;
}

function hideAlert() {
  alertBox.hidden = true;
  alertBox.textContent = "";
}

/* ---------- Small helpers ---------- */

function makeReference() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(6);
  if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(bytes);
  else bytes.forEach((_, i) => (bytes[i] = Math.floor(Math.random() * 256)));
  return `SB-${Array.from(bytes, (byte) => chars[byte % chars.length]).join("")}`;
}

function readSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (error) {
    return [];
  }
}

function remember(key) {
  try {
    const saved = readSaved();
    saved.push(key);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved.slice(-50)));
  } catch (error) {
    /* Storage can be blocked. That only turns off the repeat-submission warning. */
  }
}

function setLoading(isLoading) {
  submitting = isLoading;
  submitBtn.disabled = isLoading;
  submitBtn.dataset.loading = String(isLoading);
  submitBtn.setAttribute("aria-busy", String(isLoading));
  submitLabel.textContent = isLoading ? "Sending…" : "Register now";
}

/* ---------- Success screen ---------- */

function showSuccess(payload, isDemo) {
  const rows = [
    ["Reference", payload.ref],
    ["Name", payload.name],
    ["Institution", payload.institution],
    ["Category", payload.categoryName],
    ["Phone", payload.phone],
  ];
  summaryEl.innerHTML = rows
    .map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`)
    .join("");

  demoNote.hidden = !isDemo;
  form.hidden = true;
  successBox.hidden = false;
  successBox.scrollIntoView({ behavior: "smooth", block: "center" });
  successTitle.focus({ preventScroll: true });
}

function resetForm() {
  form.reset();
  Object.keys(fields).forEach(clearError);
  hideAlert();
  duplicateWarned = false;
  successBox.hidden = true;
  form.hidden = false;
  updateCategoryHint();
  fields.name.input.focus();
}

/* ---------- Events ---------- */

categorySelect.addEventListener("change", updateCategoryHint);

Object.entries(fields).forEach(([key, field]) => {
  field.input.addEventListener("input", () => {
    if (field.input.getAttribute("aria-invalid") === "true") {
      const result = field.validate(field.input.value);
      if (result.ok) clearError(key);
    }
  });
  field.input.addEventListener("change", () => {
    if (key === "category") clearError(key);
  });
});

fields.phone.input.addEventListener("blur", () => {
  const result = validatePhone(fields.phone.input.value);
  if (result.ok) {
    fields.phone.input.value = result.value;
    clearError("phone");
  }
});

form.addEventListener("input", () => {
  duplicateWarned = false;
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

  const category = allCategories.find((item) => item.id === values.category);
  const payload = {
    ref: makeReference(),
    name: values.name,
    institution: values.institution,
    wing: category.wing === "science" ? "Science & Tech" : "Business",
    categoryId: category.id,
    categoryName: category.name,
    phone: values.phone,
    submittedAt: new Date().toISOString(),
    source: "website",
  };

  // Bots fill the hidden field. Pretend it worked, but send nothing.
  if (honeypot && honeypot.value) {
    showSuccess(payload, false);
    return;
  }

  // Gentle warning if this phone + category was already submitted from this device.
  const duplicateKey = `${values.phone}|${category.id}`;
  if (!duplicateWarned && readSaved().includes(duplicateKey)) {
    duplicateWarned = true;
    showAlert(
      "This number was already registered for this category on this device. If your first attempt failed, press Register now again to send it anyway.",
      "warn"
    );
    return;
  }

  setLoading(true);
  try {
    const result = await submitRegistration(payload, eventConfig.registerEndpoint);
    if (!result.demo) remember(duplicateKey);
    showSuccess(payload, result.demo);
  } catch (error) {
    console.error("[SCI-BIZ] registration failed:", error);
    showAlert("We couldn't send your registration. Check your internet connection and try again.");
  } finally {
    setLoading(false);
  }
});

registerAnotherBtn.addEventListener("click", resetForm);

/* ---------- Start up ---------- */

buildCategoryOptions();

const presetId = params.get("category");
if (presetId && allCategories.some((category) => category.id === presetId)) {
  categorySelect.value = presetId;
}
updateCategoryHint();

document.querySelectorAll("[data-contact-email]").forEach((link) => {
  const email = eventConfig.contact.email;
  if (!email) {
    link.closest("p").hidden = true;
    return;
  }
  link.href = `mailto:${email}`;
  link.textContent = email;
});