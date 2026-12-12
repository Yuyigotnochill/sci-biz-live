/*
  What this controls: the rules for each Register field (name, institution, category, phone) and their error messages.
  Edit this when: you want stricter/looser rules or different error wording.
  Each function returns { ok: true, value } or { ok: false, error }.
*/

const fail = (error) => ({ ok: false, error });
const pass = (value) => ({ ok: true, value });

export function validateName(raw = "") {
  const value = raw.trim().replace(/\s+/g, " ");
  if (!value) return fail("Please enter your full name.");
  if (value.length < 3) return fail("That name looks too short.");
  if (value.length > 60) return fail("Please keep your name under 60 characters.");
  if (!/^[\p{L}][\p{L}\s.'’-]*$/u.test(value)) return fail("Use letters only (no numbers or symbols).");
  return pass(value);
}

export function validateInstitution(raw = "") {
  const value = raw.trim().replace(/\s+/g, " ");
  if (!value) return fail("Please enter your school or college.");
  if (value.length < 3) return fail("That institution name looks too short.");
  if (value.length > 80) return fail("Please keep it under 80 characters.");
  if (!/^[\p{L}\p{N}][\p{L}\p{N}\s.,'’&()/-]*$/u.test(value)) return fail("Please remove any unusual symbols.");
  return pass(value);
}

export function validateCategory(raw = "", categories = []) {
  if (!raw) return fail("Please choose a category.");
  if (!categories.some((category) => category.id === raw)) return fail("Please choose a category from the list.");
  return pass(raw);
}

export function validatePhone(raw = "") {
  let digits = raw.replace(/\D/g, "");

  if (digits.startsWith("0092")) digits = `0${digits.slice(4)}`; // 0092300...
  else if (digits.startsWith("92") && digits.length === 12) digits = `0${digits.slice(2)}`; // +92300...
  else if (digits.length === 10 && digits.startsWith("3")) digits = `0${digits}`; // 300... (leading 0 missing)

  if (!/^03\d{9}$/.test(digits)) {
    return fail("Enter a valid Pakistani mobile number, like 0300-1234567.");
  }
  return pass(`${digits.slice(0, 4)}-${digits.slice(4)}`);
}
export function validateEmail(raw = "") {
  const value = raw.trim();
  if (!value) return fail("Please enter your email address.");
  if (value.length > 254) return fail("That email address is too long.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return fail("Enter a valid email address, like name@example.com.");
  return pass(value);
}

export function validateMessage(raw = "") {
  const value = raw.trim();
  if (!value) return fail("Please write a message.");
  if (value.length < 10) return fail("Please write a little more (at least 10 characters).");
  if (value.length > 1000) return fail("Please keep your message under 1000 characters.");
  return pass(value);
}