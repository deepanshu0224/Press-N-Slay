import { useState } from "react";
import { Nail } from "./Nail.jsx";
import { WhatsAppIcon } from "./WhatsAppIcon.jsx";
import { useReveal } from "../hooks/useReveal.js";
import { buildWhatsAppUrl, orderMessage } from "../utils/whatsapp.js";

export function ProductCard({ product, index }) {
  const [ref, visible] = useReveal();
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      ref={ref}
      className={"card" + (visible ? " reveal-in" : " reveal-out")}
      style={{ transitionDelay: `${(index % 4) * 70}ms` }}
    >
      {product.image && !imgFailed ? (
        <img
          className="card-photo"
          src={product.image}
          alt={`${product.name} nail set, ${product.finish.toLowerCase()} finish`}
          loading="lazy"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <Nail c1={product.c1} c2={product.c2} width={44} height={170} style={{ marginBottom: 16 }} />
      )}
      <div className="finish mono">{product.finish}</div>
      <h3>{product.name}</h3>
      <div className="shade mono">{product.shade}</div>
      <div className="price">₹{product.price}</div>
      <a
        className="order-btn"
        href={buildWhatsAppUrl(orderMessage(product))}
        target="_blank"
        rel="noopener noreferrer"
      >
        <WhatsAppIcon />
        Order on WhatsApp
      </a>
    </div>
  );
}

export default ProductCard;
