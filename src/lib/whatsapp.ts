import { business } from "@/data/site";

export function getWhatsappUrl(message = business.whatsappMessage) {
  return `https://wa.me/${business.phoneRaw}?text=${encodeURIComponent(
    message,
  )}`;
}
