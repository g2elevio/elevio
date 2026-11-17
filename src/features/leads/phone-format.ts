/**
 * Máscara visual do telefone digitado: (45) 9999-9999 ou (45) 99999-9999.
 * Só apresentação; o servidor normaliza para dígitos em `normalizeBrazilianPhone`.
 * Não acrescenta separador no fim, para o Backspace sempre apagar um dígito.
 */
export function formatPhoneInput(value: string): string {
  let digits = value.replace(/\D/g, "");
  // Número colado com código do país (+55): remove o 55 só quando sobram dígitos demais.
  if (digits.length > 11 && digits.startsWith("55")) digits = digits.slice(2);
  digits = digits.slice(0, 11);

  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;

  const ddd = digits.slice(0, 2);
  const number = digits.slice(2);
  if (number.length <= 4) return `(${ddd}) ${number}`;
  const split = number.length === 9 ? 5 : 4;
  return `(${ddd}) ${number.slice(0, split)}-${number.slice(split)}`;
}

/** Posição do cursor logo após o `digitCount`-ésimo dígito de `formatted`. */
export function caretAfterDigits(formatted: string, digitCount: number): number {
  if (digitCount <= 0) return 0;
  let seen = 0;
  for (let index = 0; index < formatted.length; index++) {
    if (/\d/.test(formatted[index]) && ++seen === digitCount) return index + 1;
  }
  return formatted.length;
}
