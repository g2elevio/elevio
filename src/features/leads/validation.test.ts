import { describe, expect, it } from "vitest";
import { leadSchema, normalizeBrazilianPhone } from "./validation";

describe("normalizeBrazilianPhone", () => {
  it.each([
    ["(45) 91234-5678", "5545912345678"],
    ["45912345678", "5545912345678"],
    ["+55 45 91234-5678", "5545912345678"],
    ["(11) 3456-7890", "551134567890"],
  ])("accepts %s", (input, expected) => {
    expect(normalizeBrazilianPhone(input)).toBe(expected);
  });

  it.each([
    ["91234-5678", "missing DDD"],
    ["(20) 91234-5678", "unused DDD"],
    ["(45) 81234-5678", "9-digit number not starting with 9"],
    ["(45) 9123-456", "too short"],
    ["(45) 6234-5678", "8-digit number that is not a landline"],
    ["", "empty"],
  ])("rejects %s (%s)", (input) => {
    expect(normalizeBrazilianPhone(input)).toBeNull();
  });
});

describe("leadSchema", () => {
  const valid = {
    name: "  Maria Souza ",
    whatsapp: "(45) 91234-5678",
    segment: "Odontologia",
    challenge: "Atendimento lento no WhatsApp",
    consent: "on",
  };

  it("trims the name and normalizes the WhatsApp", () => {
    expect(leadSchema.parse(valid)).toMatchObject({ name: "Maria Souza", whatsapp: "5545912345678" });
  });

  it("requires consent", () => {
    const result = leadSchema.safeParse({ ...valid, consent: undefined });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.path).toEqual(["consent"]);
  });

  it("rejects segments and challenges outside the offered options", () => {
    const result = leadSchema.safeParse({ ...valid, segment: "Hacker", challenge: "" });
    expect(result.error?.issues.map((issue) => issue.path[0])).toEqual(["segment", "challenge"]);
  });
});
