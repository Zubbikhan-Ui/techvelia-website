export const phoneError = "Enter a WhatsApp or mobile number with 7 to 15 digits.";

export function validPhone(value: string) {
  const phone = value.trim();
  if (phone.length > 32 || !/^\+?[0-9 ().-]+$/.test(phone)) return false;
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15 && !/^0+$/.test(digits);
}
