import { describe, expect, it } from "vitest";
import { formatCep, isValidCep, isValidPhone, parsePhone, whatsappLink } from "../src";

describe("telefone", () => {
  it("interpreta celular com variações de entrada", () => {
    for (const v of ["(83) 98831-9799", "83988319799", "+55 83 98831-9799", "055 83 98831-9799", "5583988319799"]) {
      const p = parsePhone(v);
      expect(p?.kind).toBe("mobile");
      expect(p?.formatted).toBe("(83) 98831-9799");
      expect(p?.international).toBe("+55 83 98831-9799");
      expect(p?.whatsapp).toBe("5583988319799");
    }
  });

  it("interpreta fixo", () => {
    const p = parsePhone("(83) 3238-4374");
    expect(p?.kind).toBe("landline");
    expect(p?.formatted).toBe("(83) 3238-4374");
  });

  it("rejeita DDD inexistente, celular sem 9 e fixo começando errado", () => {
    expect(isValidPhone("(10) 98831-9799")).toBe(false);
    expect(isValidPhone("(83) 88831-9799")).toBe(false);
    expect(isValidPhone("(83) 1238-4374")).toBe(false);
    expect(isValidPhone("12345")).toBe(false);
  });

  it("monta link do WhatsApp", () => {
    expect(whatsappLink("(83) 98831-9799")).toBe("https://wa.me/5583988319799");
    expect(whatsappLink("83988319799", "Olá! Quero agendar.")).toBe(
      "https://wa.me/5583988319799?text=Ol%C3%A1!%20Quero%20agendar.",
    );
    expect(whatsappLink("123")).toBeNull();
  });
});

describe("cep", () => {
  it("valida e formata", () => {
    expect(isValidCep("58038-001")).toBe(true);
    expect(isValidCep("00000000")).toBe(false);
    expect(isValidCep("5803")).toBe(false);
    expect(formatCep("58038001")).toBe("58038-001");
    expect(formatCep("58")).toBe("58");
  });
});
