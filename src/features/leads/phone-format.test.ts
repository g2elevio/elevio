import { describe, expect, it } from "vitest";
import { caretAfterDigits, formatPhoneInput } from "./phone-format";
import { normalizeBrazilianPhone } from "./validation";

describe("formatPhoneInput", () => {
  it.each([
    ["", ""],
    ["4", "(4"],
    ["45", "(45"],
    ["459", "(45) 9"],
    ["459123", "(45) 9123"],
    ["4591234", "(45) 9123-4"],
    ["4532345678", "(45) 3234-5678"],
    ["45912345678", "(45) 91234-5678"],
    ["459123456789", "(45) 91234-5678"],
    ["+55 45 91234-5678", "(45) 91234-5678"],
    ["(45) 9123a4", "(45) 9123-4"],
  ])("formats %j as %j", (input, expected) => {
    expect(formatPhoneInput(input)).toBe(expected);
  });

  it("keeps a formatted number valid for the server", () => {
    expect(normalizeBrazilianPhone(formatPhoneInput("45912345678"))).toBe("5545912345678");
    expect(normalizeBrazilianPhone(formatPhoneInput("4532345678"))).toBe("554532345678");
  });
});

describe("caretAfterDigits", () => {
  it("places the caret after the given digit, skipping separators", () => {
    expect(caretAfterDigits("(45) 91234-5678", 0)).toBe(0);
    expect(caretAfterDigits("(45) 91234-5678", 2)).toBe(3);
    expect(caretAfterDigits("(45) 91234-5678", 7)).toBe(10);
    expect(caretAfterDigits("(45) 91234-5678", 20)).toBe(15);
  });
});
