const CPF_LENGTH = 11;

/** Remove tudo que não for dígito. */
export function onlyDigits(value: string): string {
  return value.replace(/\D/g, "");
}

function checkDigit(base: number[]): number {
  const weightStart = base.length + 1;
  const sum = base.reduce((acc, digit, i) => acc + digit * (weightStart - i), 0);
  const rest = (sum * 10) % 11;
  return rest === 10 ? 0 : rest;
}

/**
 * Valida um CPF (com ou sem máscara).
 * Rejeita sequências repetidas como 111.111.111-11, que passam no cálculo mas são inválidas.
 */
export function isValidCpf(value: string): boolean {
  const digits = onlyDigits(value);
  if (digits.length !== CPF_LENGTH) return false;
  if (/^(\d)\1{10}$/.test(digits)) return false;

  const nums = digits.split("").map(Number);
  const first = checkDigit(nums.slice(0, 9));
  if (first !== nums[9]) return false;
  const second = checkDigit(nums.slice(0, 10));
  return second === nums[10];
}

/** Aplica a máscara 000.000.000-00. Retorna a entrada limpa se não tiver 11 dígitos. */
export function formatCpf(value: string): string {
  const d = onlyDigits(value);
  if (d.length !== CPF_LENGTH) return d;
  return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`;
}

/** Gera um CPF válido (para testes e dados de exemplo). Aceita um gerador aleatório para ser determinístico. */
export function generateCpf(random: () => number = Math.random): string {
  const base = Array.from({ length: 9 }, () => Math.floor(random() * 10));
  if (base.every((n) => n === base[0])) base[8] = (base[8] + 1) % 10;
  const first = checkDigit(base);
  const second = checkDigit([...base, first]);
  return [...base, first, second].join("");
}
