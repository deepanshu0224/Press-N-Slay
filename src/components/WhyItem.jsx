import { useReveal } from "../hooks/useReveal.js";

export function WhyItem({ item, index }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={"why-item" + (visible ? " reveal-in" : " reveal-out")}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <span className="mono eyebrow-tag">{item.tag}</span>
      <h3>{item.title}</h3>
      <p>{item.copy}</p>
    </div>
  );
}

export default WhyItem;
