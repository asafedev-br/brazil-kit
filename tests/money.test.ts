import { describe, expect, it } from "vitest";
import { formatBrl, parseBrlToCents, splitCents } from "../src";

describe("dinheiro", () => {
  it("formata em reais", () => {
    expect(formatBrl(1234.5)).toBe("R$ 1.234,50");
    expect(formatBrl(0)).toBe("R$ 0,00");
    expect(formatBrl(-10)).toBe("-R$ 10,00");
    expect(() => formatBrl(Number.NaN)).toThrow(RangeError);
  });

  it("converte texto em centavos", () => {
    expect(parseBrlToCents("R$ 1.234,50")).toBe(123450);
    expect(parseBrlToCents("1234,5")).toBe(123450);
    expect(parseBrlToCents("1.234")).toBe(123400);
    expect(parseBrlToCents("0,99")).toBe(99);
    expect(parseBrlToCents(",50")).toBe(50);
    expect(parseBrlToCents("-12,30")).toBe(-1230);
  });

  it("recusa texto sem sentido", () => {
    expect(parseBrlToCents("")).toBeNull();
    expect(parseBrlToCents("abc")).toBeNull();
    expect(parseBrlToCents("1,234")).toBeNull();
    expect(parseBrlToCents("R$")).toBeNull();
  });

  it("divide centavos sem perder nenhum", () => {
    expect(splitCents(10000, 3)).toEqual([3334, 3333, 3333]);
    expect(splitCents(10000, 3).reduce((a, b) => a + b, 0)).toBe(10000);
    expect(splitCents(5, 1)).toEqual([5]);
    expect(() => splitCents(10.5, 2)).toThrow(RangeError);
    expect(() => splitCents(10, 0)).toThrow(RangeError);
  });
});
