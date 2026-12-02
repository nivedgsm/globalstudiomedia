const gsmWhatsAppNumber = "917559974470";

export function gsmWhatsAppLink(message: string) {
  return `https://wa.me/${gsmWhatsAppNumber}?text=${encodeURIComponent(message)}`;
}
