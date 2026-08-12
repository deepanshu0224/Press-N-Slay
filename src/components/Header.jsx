import { useState } from "react";
import { Menu, X } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon.jsx";
import { buildWhatsAppUrl } from "../utils/whatsapp.js";
import { SITE } from "../config.js";

const TABS = [
  { id: "home", label: "Home" },
  { id: "catalog", label: "Catalog" },
  { id: "contact", label: "Contact" },
];

export function Header({ page, goTo }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleGo = (id) => {
    goTo(id);
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <div className="logo">
          <span className="dot" />
          {SITE.name}
        </div>

        <nav className="tabs tabs-desktop" aria-label="Main">
          {TABS.map((t) => (
            <button
              key={t.id}
              className={"nail-tab" + (page === t.id ? " active" : "")}
              onClick={() => handleGo(t.id)}
              aria-current={page === t.id ? "page" : undefined}
            >
              {t.label}
            </button>
          ))}
        </nav>

        <a
          className="cta-whatsapp-small"
          href={buildWhatsAppUrl("Hi! I'd like to ask about a custom set.")}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon size={15} />
          Chat on WhatsApp
        </a>

        <button
          className="hamburger"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className={"mobile-menu" + (menuOpen ? " open" : "")}>
        {TABS.map((t) => (
          <button
            key={t.id}
            className={"mobile-menu-item" + (page === t.id ? " active" : "")}
            onClick={() => handleGo(t.id)}
          >
            {t.label}
          </button>
        ))}
        <a
          className="mobile-menu-cta"
          href={buildWhatsAppUrl("Hi! I'd like to ask about a custom set.")}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon size={16} />
          Chat on WhatsApp
        </a>
      </div>
    </header>
  );
}

export default Header;
