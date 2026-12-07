export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
}

export function isValidPincode(pincode) {
  return /^\d{6}$/.test(String(pincode || "").trim());
}

export function isValidPhone(phone) {
  return /^(\+?\d{1,3}[- ]?)?\d{10}$/.test(String(phone || "").trim());
}

export function validatePassword(password) {
  const value = String(password || "");
  if (value.length < 6) {
    return "Password must be at least 6 characters long.";
  }
  return "";
}
