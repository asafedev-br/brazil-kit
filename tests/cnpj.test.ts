import { describe, expect, it } from "vitest";
import { cleanCnpj, cnpjCheckDigits, formatCnpj, isValidCnpj } from "../src";

describe("cnpj numérico", () => {
  it("valida com e sem máscara", () => {
    expect(isValidCnpj("11.222.333/0001-81")).toBe(true);
    expect(isValidCnpj("11222333000181")).toBe(true);
  });

  it("rejeita dígito errado, tamanho errado e repetidos", () => {
    expect(isValidCnpj("11.222.333/0001-82")).toBe(false);
    expect(isValidCnpj("1122233300018")).toBe(false);
    expect(isValidCnpj("00000000000000")).toBe(false);
  });
});

describe("cnpj alfanumérico", () => {
  it("valida o exemplo oficial da Receita Federal", () => {
    expect(isValidCnpj("12.ABC.345/01DE-35")).toBe(true);
    expect(isValidCnpj("12abc34501de35")).toBe(true);
  });

  it("rejeita letras nos dígitos verificadores", () => {
    expect(isValidCnpj("12.ABC.345/01DE-3A")).toBe(false);
  });

  it("rejeita dígito verificador errado", () => {
    expect(isValidCnpj("12.ABC.345/01DE-36")).toBe(false);
  });

  it("calcula dígitos que fecham o ciclo", () => {
    for (const base of ["12ABC34501DE", "112223330001", "AB12CD34EF56", "ZZZZZZZZZZZZ"]) {
      expect(isValidCnpj(base + cnpjCheckDigits(base))).toBe(true);
    }
  });

  it("recusa base inválida", () => {
    expect(() => cnpjCheckDigits("123")).toThrow(RangeError);
  });
});

describe("cnpj formatação", () => {
  it("formata e limpa", () => {
    expect(formatCnpj("12abc34501de35")).toBe("12.ABC.345/01DE-35");
    expect(formatCnpj("123")).toBe("123");
    expect(cleanCnpj("12.abc.345/01de-35")).toBe("12ABC34501DE35");
  });
});
