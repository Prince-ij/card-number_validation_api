import { test, describe } from "node:test";
import assert from "node:assert";
import { isValidCardNumber } from "../src/services/validator.js";

describe("Card Number Validator", () => {
  describe("Valid inputs", () => {
    test("valid Visa card number", () => {
      const result = isValidCardNumber("4539578763621486");
      assert.strictEqual(result.valid, true);
      assert.strictEqual(result.reason, undefined);
    });

    test("valid Mastercard number", () => {
      const result = isValidCardNumber("5555555555554444");
      assert.strictEqual(result.valid, true);
      assert.strictEqual(result.reason, undefined);
    });

    test("valid card with spaces", () => {
      const result = isValidCardNumber("4539 5787 6362 1486");
      assert.strictEqual(result.valid, true);
    });

    test("valid card with hyphens", () => {
      const result = isValidCardNumber("4539-5787-6362-1486");
      assert.strictEqual(result.valid, true);
    });

    test("valid card with mixed formatting", () => {
      const result = isValidCardNumber("4539 5787-6362 1486");
      assert.strictEqual(result.valid, true);
    });
  });

  describe("Invalid inputs - empty or malformed", () => {
    test("reject empty string", () => {
      const result = isValidCardNumber("");
      assert.strictEqual(result.valid, false);
    });

    test("reject whitespace-only input", () => {
      const result = isValidCardNumber("   ");
      assert.strictEqual(result.valid, false);
    });

    test("reject non-numeric characters", () => {
      const result = isValidCardNumber("4539abcd63621486");
      assert.strictEqual(result.valid, false);
    });

    test("reject special characters", () => {
      const result = isValidCardNumber("4539@5787#6362!1486");
      assert.strictEqual(result.valid, false);
    });
  });

  describe("Invalid inputs - length rules", () => {
    test("reject too short card number", () => {
      const result = isValidCardNumber("123456789");
      assert.strictEqual(result.valid, false);
    });

    test("reject too long card number", () => {
      const result = isValidCardNumber("12345678901234567890");
      assert.strictEqual(result.valid, false);
    });
  });


  describe("Edge cases", () => {
    test("handles spaces and hyphens together", () => {
      const result = isValidCardNumber("4539 5787-6362 1486");
      assert.strictEqual(result.valid, true);
    });

    test("trims input correctly", () => {
      const result = isValidCardNumber("   4539578763621486   ");
      assert.strictEqual(result.valid, true);
    });
  });
});
