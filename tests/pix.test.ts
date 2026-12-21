import { describe, expect, it } from "vitest";
import { detectPixKey, isValidPixKey } from "../src";

describe("chave pix", () => {
  it("detecta cada tipo", () => {
    expect(detectPixKey("529.982.247-25")).toBe("cpf");
    expect(detectPixKey("11.222.333/0001-81")).toBe("cnpj");
    expect(detectPixKey("12.ABC.345/01DE-35")).toBe("cnpj");
    expect(detectPixKey("contato@exemplo.com.br")).toBe("email");
    expect(detectPixKey("+5583988319799")).toBe("phone");
    expect(detectPixKey("123e4567-e89b-42d3-a456-426614174000")).toBe("random");
  });

  it("recusa o que não é chave", () => {
    expect(detectPixKey("")).toBeNull();
    expect(detectPixKey("   ")).toBeNull();
    expect(detectPixKey("529.982.247-24")).toBeNull();
    expect(detectPixKey("+553238437")).toBeNull();
    expect(detectPixKey("+553232384374")).toBeNull();
    expect(detectPixKey("sem-arroba.com")).toBeNull();
    expect(isValidPixKey("texto qualquer")).toBe(false);
    expect(isValidPixKey("contato@exemplo.com")).toBe(true);
  });
});
