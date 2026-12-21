/**
 * CNPJ numérico e alfanumérico.
 *
 * A Receita Federal passou a emitir CNPJ alfanumérico (letras A a Z nas 12 primeiras posições)
 * a partir de julho de 2026. Os dois dígitos verificadores continuam numéricos e o cálculo usa
 * o valor ASCII do caractere menos 48 (0 a 9 viram 0 a 9, A a Z viram 17 a 42).
 */
const CNPJ_LENGTH = 14;
const WEIGHTS_FIRST = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
const WEIGHTS_SECOND = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

/** Remove máscara e coloca em maiúsculas. Mantém letras e números. */
export function cleanCnpj(value: string): string {
  return value.toUpperCase().replace(/[^0-9A-Z]/g, "");
}

function charValue(char: string): number {
  return char.charCodeAt(0) - 48;
}

function checkDigit(chars: string, weights: number[]): number {
  const sum = weights.reduce((acc, weight, i) => acc + charValue(chars[i]) * weight, 0);
  const rest = sum % 11;
  return rest < 2 ? 0 : 11 - rest;
}

/** Valida CNPJ numérico ou alfanumérico, com ou sem máscara. */
export function isValidCnpj(value: string): boolean {
  const cleaned = cleanCnpj(value);
  if (cleaned.length !== CNPJ_LENGTH) return false;
  if (!/^[0-9A-Z]{12}[0-9]{2}$/.test(cleaned)) return false;
  if (/^(.)\1{13}$/.test(cleaned)) return false;

  const first = checkDigit(cleaned, WEIGHTS_FIRST);
  if (first !== Number(cleaned[12])) return false;
  const second = checkDigit(cleaned.slice(0, 13), WEIGHTS_SECOND);
  return second === Number(cleaned[13]);
}

/** Aplica a máscara XX.XXX.XXX/XXXX-XX. Retorna a entrada limpa se não tiver 14 caracteres. */
export function formatCnpj(value: string): string {
  const c = cleanCnpj(value);
  if (c.length !== CNPJ_LENGTH) return c;
  return `${c.slice(0, 2)}.${c.slice(2, 5)}.${c.slice(5, 8)}/${c.slice(8, 12)}-${c.slice(12)}`;
}

/** Calcula os dois dígitos verificadores de uma base de 12 caracteres. Útil para testes. */
export function cnpjCheckDigits(base12: string): string {
  const base = cleanCnpj(base12);
  if (!/^[0-9A-Z]{12}$/.test(base)) {
    throw new RangeError("A base do CNPJ precisa ter 12 caracteres entre 0-9 e A-Z.");
  }
  const first = checkDigit(base, WEIGHTS_FIRST);
  const second = checkDigit(base + first, WEIGHTS_SECOND);
  return `${first}${second}`;
}
