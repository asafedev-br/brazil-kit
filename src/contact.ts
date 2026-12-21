import { onlyDigits } from "./cpf";

/** DDDs válidos no Brasil (Anatel). */
const VALID_DDD = new Set([
  11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 24, 27, 28, 31, 32, 33, 34, 35, 37, 38, 41, 42, 43, 44, 45, 46, 47, 48,
  49, 51, 53, 54, 55, 61, 62, 63, 64, 65, 66, 67, 68, 69, 71, 73, 74, 75, 77, 79, 81, 82, 83, 84, 85, 86, 87, 88, 89,
  91, 92, 93, 94, 95, 96, 97, 98, 99,
]);

export type PhoneKind = "mobile" | "landline";

export interface ParsedPhone {
  ddd: string;
  number: string;
  kind: PhoneKind;
  /** (83) 98831-9799 ou (83) 3238-4374 */
  formatted: string;
  /** +55 83 98831-9799, pronto para exibir */
  international: string;
  /** 5583988319799, pronto para wa.me */
  whatsapp: string;
}

/** Interpreta um telefone brasileiro. Aceita +55, 0 antes do DDD, máscaras e espaços. */
export function parsePhone(value: string): ParsedPhone | null {
  let d = onlyDigits(value).replace(/^0+/, "");
  if (d.startsWith("55") && (d.length === 12 || d.length === 13)) d = d.slice(2);
  if (d.length !== 10 && d.length !== 11) return null;

  const ddd = d.slice(0, 2);
  if (!VALID_DDD.has(Number(ddd))) return null;
  const number = d.slice(2);

  if (number.length === 9) {
    if (number[0] !== "9") return null;
    const formatted = `(${ddd}) ${number.slice(0, 5)}-${number.slice(5)}`;
    return build(ddd, number, "mobile", formatted);
  }
  if (!/^[2-5]/.test(number)) return null;
  const formatted = `(${ddd}) ${number.slice(0, 4)}-${number.slice(4)}`;
  return build(ddd, number, "landline", formatted);
}

function build(ddd: string, number: string, kind: PhoneKind, formatted: string): ParsedPhone {
  const split = kind === "mobile" ? 5 : 4;
  return {
    ddd,
    number,
    kind,
    formatted,
    international: `+55 ${ddd} ${number.slice(0, split)}-${number.slice(split)}`,
    whatsapp: `55${ddd}${number}`,
  };
}

export function isValidPhone(value: string): boolean {
  return parsePhone(value) !== null;
}

/** Link wa.me com mensagem opcional já codificada. Retorna null se o telefone for inválido. */
export function whatsappLink(phone: string, message?: string): string | null {
  const parsed = parsePhone(phone);
  if (!parsed) return null;
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${parsed.whatsapp}${query}`;
}

/** Valida CEP (8 dígitos, não zerado). Não consulta nenhum serviço externo. */
export function isValidCep(value: string): boolean {
  const d = onlyDigits(value);
  return d.length === 8 && !/^0{8}$/.test(d);
}

export function formatCep(value: string): string {
  const d = onlyDigits(value);
  return d.length === 8 ? `${d.slice(0, 5)}-${d.slice(5)}` : d;
}
