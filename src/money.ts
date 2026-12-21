const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

/** 1234.5 -> "R$ 1.234,50". Usa espaço comum no lugar do espaço não separável para facilitar comparações. */
export function formatBrl(value: number): string {
  if (!Number.isFinite(value)) throw new RangeError("Valor monetário precisa ser um número finito.");
  return brl.format(value).replace(/\u00a0/g, " ");
}

/**
 * "R$ 1.234,50", "1234,5" ou "1.234" -> centavos inteiros (123450).
 * Trabalhar em centavos evita erros de ponto flutuante. Retorna null se não entender o texto.
 */
export function parseBrlToCents(text: string): number | null {
  const cleaned = text.replace(/R\$|\s/g, "");
  if (!/^-?[\d.]*(,\d{1,2})?$/.test(cleaned) || !/\d/.test(cleaned)) return null;
  const negative = cleaned.startsWith("-");
  const [intPart, decPart = ""] = cleaned.replace("-", "").split(",");
  const int = intPart.replace(/\./g, "");
  if (int !== "" && !/^\d+$/.test(int)) return null;
  const cents = Number(int || "0") * 100 + Number(decPart.padEnd(2, "0"));
  return negative ? -cents : cents;
}

/** Divide um valor em centavos em N parcelas, jogando o resto para as primeiras parcelas. */
export function splitCents(totalCents: number, parts: number): number[] {
  if (!Number.isInteger(totalCents)) throw new RangeError("totalCents precisa ser inteiro.");
  if (!Number.isInteger(parts) || parts < 1) throw new RangeError("parts precisa ser inteiro maior que zero.");
  const base = Math.floor(totalCents / parts);
  const rest = totalCents - base * parts;
  return Array.from({ length: parts }, (_, i) => base + (i < rest ? 1 : 0));
}
