import { ArrowRight, Sparkles } from "lucide-react";
import { Nail } from "./Nail.jsx";
import { WhyItem } from "./WhyItem.jsx";
import { PRODUCTS, WHY_ITEMS } from "../data/products.js";

export function Home({ goTo }) {
  return (
    <section className="page">
      <div className="hero">
        <div>
          <span className="eyebrow mono">
            <Sparkles size={12} style={{ marginRight: 6, verticalAlign: "-2px" }} />
            Press-on · Add-on · No salon needed
          </span>
          <h1>
            Fabulous nails,
            <br />
            <em>one chat</em> away.
          </h1>
          <p className="lede">
            Salon-grade add-on nail sets you apply yourself in minutes. Pick a shade, tap order, and we'll confirm
            your set over WhatsApp — no cart, no checkout, no waiting on hold.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => goTo("catalog")}>
              Browse the catalog <ArrowRight size={15} />
            </button>
            <button className="btn-ghost" onClick={() => goTo("contact")}>
              Ask a question
            </button>
          </div>
        </div>

        <div>
          <div className="nail-strip">
            {PRODUCTS.slice(0, 6).map((p) => (
              <Nail key={p.id} c1={p.c1} c2={p.c2} title={p.name} />
            ))}
          </div>
          <p className="strip-note">This season's shade wall</p>
        </div>
      </div>

      <div className="why">
        {WHY_ITEMS.map((item, i) => (
          <WhyItem key={item.tag} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}

export default Home;
