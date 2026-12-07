import LanguageSelector from "./LanguageSelector";
import OriginalTextToggle from "./OriginalTextToggle";

export default function TranslationToolbar({ showOriginal, onToggle }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <LanguageSelector />
      <OriginalTextToggle showOriginal={showOriginal} onToggle={onToggle} />
    </div>
  );
}
