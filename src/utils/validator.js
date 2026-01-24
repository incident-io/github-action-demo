/**
 * Validates a payment request
 * @param {Object} payment - Payment request object
 * @param {number} payment.amount - Payment amount
 * @param {string} payment.currency - Currency code (USD, EUR, etc.)
 * @param {string} payment.cardNumber - Card number
 * @returns {Object} Validation result with valid flag and errors array
 */
function validatePaymentRequest({ amount, currency, cardNumber }) {
  const errors = [];

  // Validate amount
  if (amount === undefined || amount === null) {
    errors.push('Amount is required');
  } else if (typeof amount !== 'number') {
    errors.push('Amount must be a number');
  } else if (amount <= 0) {
    errors.push('Amount must be greater than 0');
  } else if (amount > 999999) {
    errors.push('Amount exceeds maximum allowed value');
  }

  // Validate currency
  if (!currency) {
    errors.push('Currency is required');
  } else if (typeof currency !== 'string') {
    errors.push('Currency must be a string');
  } else if (!['USD', 'EUR', 'GBP', 'JPY', 'CAD'].includes(currency.toUpperCase())) {
    errors.push('Invalid currency code');
  }

  // Validate card number (basic validation)
  if (!cardNumber) {
    errors.push('Card number is required');
  } else if (typeof cardNumber !== 'string') {
    errors.push('Card number must be a string');
  } else {
    const cleanCardNumber = cardNumber.replace(/\s/g, '');
    if (!/^\d{13,19}$/.test(cleanCardNumber)) {
      errors.push('Invalid card number format');
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Validates an account ID
 * @param {string} accountId - Account ID to validate
 * @returns {boolean} True if valid, false otherwise
 */
function validateAccountId(accountId) {
  if (!accountId || typeof accountId !== 'string') {
    return false;
  }
  return /^[a-zA-Z0-9_-]{1,50}$/.test(accountId);
}

module.exports = {
  validatePaymentRequest,
  validateAccountId
};
