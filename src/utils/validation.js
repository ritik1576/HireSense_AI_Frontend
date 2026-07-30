/**
 * Clean phone input to allow only digits and prevent entering more than 10 digits.
 * 
 * @param {string} value - The raw input value
 * @returns {string} The cleaned value containing up to 10 digits
 */
export const cleanPhoneInput = (value) => {
  if (!value) return '';
  return value.replace(/\D/g, '').slice(0, 10);
};

/**
 * Validate phone number to ensure it is exactly 10 digits.
 * 
 * @param {string} phone - The phone number to validate
 * @returns {boolean} True if valid, false otherwise
 */
export const isValidPhone = (phone) => {
  if (!phone) return false;
  return /^\d{10}$/.test(phone);
};
