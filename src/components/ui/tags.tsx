export function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="tags" aria-label="Skills and tools">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
