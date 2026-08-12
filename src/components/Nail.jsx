export function Nail({ c1, c2, width = 38, height = 150, style = {}, title }) {
  return (
    <div
      className="nail"
      title={title}
      style={{
        background: `linear-gradient(155deg, ${c1}, ${c2})`,
        width,
        height,
        ...style,
      }}
    />
  );
}

export default Nail;
