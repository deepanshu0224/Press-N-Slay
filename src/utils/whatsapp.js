import { WHATSAPP_NUMBER } from "../config.js";

export function buildWhatsAppUrl(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function orderMessage(product) {
  return product.price
    ? `Hi! I'd like to order: ${product.name} (${product.shade}) - ₹${product.price}`
    : `Hi! I have a question about ${product.name}.`;
}
