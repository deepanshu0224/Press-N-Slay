import { useCallback, useState } from "react";
import { Clock, Instagram, Phone } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon.jsx";
import { buildWhatsAppUrl } from "../utils/whatsapp.js";
import { SITE } from "../config.js";

export function Contact() {
  const [form, setForm] = useState({ name: "", shade: "", msg: "" });
  const [sent, setSent] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      const name = form.name.trim();
      const shade = form.shade.trim();
      const msg = form.msg.trim();
      let text = `Hi, I'm ${name || "a customer"}.`;
      if (shade) text += ` I'm interested in: ${shade}.`;
      if (msg) text += ` ${msg}`;
      window.open(buildWhatsAppUrl(text), "_blank");
      setSent(true);
      setTimeout(() => setSent(false), 3200);
    },
    [form]
  );

  return (
    <section className="page">
      <div className="contact-wrap">
        <div>
          <h2>Let's talk nails.</h2>
          <p className="lede">
            Sizing questions, custom shades, bulk orders for an event — reach out and we'll sort it out over chat.
          </p>

          <div className="info-row">
            <Phone size={16} className="info-icon" />
            <div>
              <span className="mono">WhatsApp</span>
              <p>{SITE.phoneDisplay}</p>
            </div>
          </div>
          <div className="info-row">
            <Clock size={16} className="info-icon" />
            <div>
              <span className="mono">Studio hours</span>
              <p>{SITE.hours}</p>
            </div>
          </div>
          <div className="info-row">
            <Instagram size={16} className="info-icon" />
            <div>
              <span className="mono">Instagram</span>
              <p>{SITE.instagram}</p>
            </div>
          </div>

          <a
            className="btn-primary"
            href={buildWhatsAppUrl("Hi! I have a general question.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon size={15} />
            Message us on WhatsApp
          </a>
        </div>

        <form className="contact-card" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="cname">Name</label>
            <input id="cname" type="text" placeholder="Your name" value={form.name} onChange={update("name")} />
          </div>
          <div className="field">
            <label htmlFor="cshade">Shade you're interested in</label>
            <input
              id="cshade"
              type="text"
              placeholder="e.g. Cherry Glaze, No. 09"
              value={form.shade}
              onChange={update("shade")}
            />
          </div>
          <div className="field">
            <label htmlFor="cmsg">Message</label>
            <textarea
              id="cmsg"
              rows={4}
              placeholder="Tell us your nail size, occasion, or any question"
              value={form.msg}
              onChange={update("msg")}
            />
          </div>
          <button className="btn-primary btn-block" type="submit">
            {sent ? "Opening WhatsApp…" : "Send via WhatsApp"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
