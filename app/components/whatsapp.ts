const gsmWhatsAppNumber = "919074173571";

export function gsmWhatsAppLink(message: string) {
  return `https://wa.me/${gsmWhatsAppNumber}?text=${encodeURIComponent(message)}`;
}
