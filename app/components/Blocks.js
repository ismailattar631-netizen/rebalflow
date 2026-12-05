// Renders simple content blocks: { h2 }, { h3 }, { p }, { ul: [] }, { ol: [] }, { note }
export default function Blocks({ blocks }) {
  return blocks.map((b, i) => {
    if (b.h2) return <h2 key={i} id={b.id}>{b.h2}</h2>;
    if (b.h3) return <h3 key={i}>{b.h3}</h3>;
    if (b.p) return <p key={i}>{b.p}</p>;
    if (b.ul)
      return (
        <ul key={i}>
          {b.ul.map((li, j) => (
            <li key={j}>{li}</li>
          ))}
        </ul>
      );
    if (b.ol)
      return (
        <ol key={i}>
          {b.ol.map((li, j) => (
            <li key={j}>{li}</li>
          ))}
        </ol>
      );
    if (b.note) return <div key={i} className="note">{b.note}</div>;
    return null;
  });
}
