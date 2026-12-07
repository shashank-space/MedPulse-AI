export default function OriginalTextToggle({ showOriginal, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="btn-secondary px-3 py-1.5 text-xs"
    >
      {showOriginal ? "Hide Original" : "Show Original"}
    </button>
  );
}
