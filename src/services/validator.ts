export interface CardValidationResult {
  valid: boolean;
  reason?: string;
}

export const isValidCardNumber = (cardNumber: string): CardValidationResult => {
  const trimmed = cardNumber.trim();

  if (!trimmed) {
    return { valid: false, reason: "card number cannot be empty" };
  }

  const cleaned = trimmed.replace(/[\s-]+/g, "");

  if (!/^\d+$/.test(cleaned)) {
    return {
      valid: false,
      reason: "card number must contain only digits, spaces, and hyphens",
    };
  }

  if (cleaned.length < 13 || cleaned.length > 19) {
    return {
      valid: false,
      reason: `card number must be between 13 and 19 digits, got ${cleaned.length}`,
    };
  }

  const digits = cleaned.split("").map(Number);
  const sum = digits.reverse().reduce((acc, digit, index) => {
    if (index % 2 === 0) return acc + digit;

    const doubled = digit * 2;
    return acc + (doubled > 9 ? doubled - 9 : doubled);
  }, 0);

  const isValid = sum % 10 === 0;
  return {
    valid: isValid,
    ...(isValid ? {} : { reason: "failed luhn check" }),
  };
};
