export function calculateSubtotal({ price, quantity }) {
  return price * quantity;
}

export function calculateCartTotal(products) {
  return products.reduce((total, product) => total + calculateSubtotal(product), 0);
}

export function normalizeCardNumber(value) {
  return value.replace(/[\s-]/g, '');
}

export function isRepeatedCardNumber(cardNumber) {
  return /^([0-9])\1{15}$/.test(cardNumber);
}