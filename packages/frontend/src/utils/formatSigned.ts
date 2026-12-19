/**
 * `format` of the value's size, signed. The sign is picked after rounding,
 * so a value too small to show reads "0.00%" rather than "−0.00%".
 */
export function formatSigned(
  value: number,
  format: (abs: number) => string,
  plus = '+',
): string {
  const formatted = format(Math.abs(value))
  if (Number.parseFloat(formatted.replace(/[^\d.]/g, '')) === 0) {
    return formatted
  }
  return `${value > 0 ? plus : '−'}${formatted}`
}
