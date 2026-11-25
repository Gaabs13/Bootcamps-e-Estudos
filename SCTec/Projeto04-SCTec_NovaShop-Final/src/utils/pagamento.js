export function normalizeCardNumber(value) {
  return value.replace(/[\s-]/g, '');
}

export function isRepeatedCardNumber(cardNumber) {
  return /^([0-9])\1{15}$/.test(cardNumber);
}