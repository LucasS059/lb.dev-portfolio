export function formatPhone(value: string) {
  let digits = value.replace(/\D/g, '')
  if (digits.startsWith('55') && digits.length > 11) digits = digits.slice(2)
  digits = digits.slice(0, 11)
  if (!digits) return ''
  if (digits.length <= 2) return `(${digits}`
  const split = digits.length === 11 ? 7 : 6
  const start = `(${digits.slice(0, 2)}) ${digits.slice(2, split)}`
  return digits.length > split ? `${start}-${digits.slice(split)}` : start
}
