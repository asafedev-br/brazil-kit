import { isValidCnpj, cleanCnpj } from "./cnpj";
import { isValidCpf, onlyDigits } from "./cpf";
import { parsePhone } from "./contact";

export type PixKeyType = "cpf" | "cnpj" | "email" | "phone" | "random";

const EMAIL = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;
const RANDOM_KEY = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * Descobre o tipo de uma chave Pix e se ela é válida.
 * Retorna null quando não casa com nenhum dos cinco formatos aceitos pelo Banco Central.
 */
export function detectPixKey(value: string): PixKeyType | null {
  const key = value.trim();
  if (!key) return null;
  if (RANDOM_KEY.test(key)) return "random";
  if (EMAIL.test(key) && key.length <= 77) return "email";
  if (key.startsWith("+55")) {
    const phone = parsePhone(key);
    return phone && phone.kind === "mobile" ? "phone" : null;
  }
  const digits = onlyDigits(key);
  if (/^[\d.\-/\s]+$/.test(key) && digits.length === 11 && isValidCpf(key)) return "cpf";
  if (cleanCnpj(key).length === 14 && isValidCnpj(key)) return "cnpj";
  return null;
}

export function isValidPixKey(value: string): boolean {
  return detectPixKey(value) !== null;
}
