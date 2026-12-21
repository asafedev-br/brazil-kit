import { describe, expect, it } from "vitest";
import { formatCpf, generateCpf, isValidCpf, onlyDigits } from "../src";

describe("cpf", () => {
  it("valida CPF com e sem máscara", () => {
    expect(isValidCpf("529.982.247-25")).toBe(true);
    expect(isValidCpf("52998224725")).toBe(true);
  });

  it("rejeita dígito verificador errado", () => {
    expect(isValidCpf("529.982.247-24")).toBe(false);
    expect(isValidCpf("529.982.247-35")).toBe(false);
  });

  it("rejeita tamanho errado e sequências repetidas", () => {
    expect(isValidCpf("")).toBe(false);
    expect(isValidCpf("1234567890")).toBe(false);
    expect(isValidCpf("111.111.111-11")).toBe(false);
    expect(isValidCpf("00000000000")).toBe(false);
  });

  it("formata e limpa", () => {
    expect(formatCpf("52998224725")).toBe("529.982.247-25");
    expect(formatCpf("123")).toBe("123");
    expect(onlyDigits("529.982.247-25")).toBe("52998224725");
  });

  it("gera CPFs sempre válidos", () => {
    for (let i = 0; i < 200; i++) expect(isValidCpf(generateCpf())).toBe(true);
  });

  it("gera de forma determinística com gerador injetado", () => {
    const seq = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9];
    let i = 0;
    const next = () => seq[i++ % seq.length];
    const a = generateCpf(next);
    i = 0;
    expect(generateCpf(next)).toBe(a);
  });

  it("evita base com todos os dígitos iguais", () => {
    expect(isValidCpf(generateCpf(() => 0))).toBe(true);
  });
});
