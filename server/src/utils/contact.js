import { env } from '../config/env.js';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MOBILE = /^\+?[\d\s()-]+$/;

// Turns what the user typed into { email } or { mobile }, or null if it is neither.
// Every spelling of the same contact gives the same result, so nobody ends up with two accounts.
export function parseContact(input) {
  const text = input.trim();
  if (EMAIL.test(text)) return { email: text.toLowerCase() };
  if (!MOBILE.test(text)) return null;

  let digits = text.replace(/\D/g, '');
  if (!text.startsWith('+')) {
    digits = digits.replace(/^0+/, '');
    if (digits.length === 10) digits = env.countryCode + digits;
  }
  return digits.length >= 11 && digits.length <= 15 ? { mobile: `+${digits}` } : null;
}