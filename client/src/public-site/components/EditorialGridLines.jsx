export default function EditorialGridLines() {
  return (
    <div className="editorial-grid-lines" aria-hidden="true">
      {Array.from({ length: 12 }).map((_, i) => (
        <span key={i} />
      ))}
    </div>
  );
}
