export function normalizeIdentifier(value: string) {
  return value.trim();
}

export function normalizeEmail(value: string) {
  return value.trim().toLowerCase();
}

export function normalizeOtp(value: string) {
  return value.replace(/\D/g, "").slice(0, 6);
}

export function validateIdentifier(value: string) {
  const normalized = normalizeIdentifier(value);
  if (!normalized) return "Email or username is required.";
  if (normalized.length > 100) return "Email or username is too long.";
  return null;
}

export function validateEmail(value: string) {
  const normalized = normalizeEmail(value);
  if (!normalized) return "Email is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) return "Enter a valid email address.";
  if (normalized.length > 255) return "Email is too long.";
  return null;
}

export function validatePassword(value: string) {
  if (value.length < 8) return "Password must be at least 8 characters.";
  if (!/[A-Z]/.test(value)) return "Password must include an uppercase letter.";
  if (!/[a-z]/.test(value)) return "Password must include a lowercase letter.";
  if (!/\d/.test(value)) return "Password must include a number.";
  if (!/[^A-Za-z0-9]/.test(value)) return "Password must include a special character.";
  return null;
}

export function validateOtp(value: string) {
  if (!/^\d{6}$/.test(value)) return "OTP must be exactly 6 digits.";
  return null;
}
