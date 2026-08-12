import { WhatsAppIcon } from "./WhatsAppIcon.jsx";
import { buildWhatsAppUrl } from "../utils/whatsapp.js";

export function FloatingWhatsApp() {
  return (
    <a
      className="fab-whatsapp"
      href={buildWhatsAppUrl("Hi! I'd like to know more about Press N Slay nail sets.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <WhatsAppIcon size={22} />
    </a>
  );
}

export default FloatingWhatsApp;
