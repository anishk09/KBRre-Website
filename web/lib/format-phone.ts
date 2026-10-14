/** Builds a valid `tel:` href in E.164-ish form, assuming a US number. */
export function toTelHref(phone: string): string {
  return `tel:+1${phone.replace(/\D/g, '')}`;
}
