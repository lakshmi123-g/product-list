export default function Pagination({ current, total, onChange }) {
  if (total <= 1) return null;

  return (
    <div className="pagination">
      {Array.from({ length: total }, (_, i) => (
        <button
          key={i}
          className={current === i + 1 ? "active" : ""}
          onClick={() => onChange(i + 1)}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}
