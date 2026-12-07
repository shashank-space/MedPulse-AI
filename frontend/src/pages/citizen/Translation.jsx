import { useState } from "react";
import { Languages, Sparkles } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import useLanguage from "../../hooks/useLanguage";

const PHRASEBOOK = {
  "Take one tablet after food": {
    hi: "भोजन के बाद एक गोली लें",
    ta: "உணவுக்குப் பிறகு ஒரு மாத்திரை எடுத்துக்கொள்ளவும்",
  },
  "Drink plenty of warm water and rest": {
    hi: "पर्याप्त गुनगुना पानी पिएं और आराम करें",
    ta: "போதுமான வெந்நீர் குடித்து ஓய்வெடுக்கவும்",
  },
  "Consult a doctor if fever lasts more than 2 days": {
    hi: "यदि बुखार 2 दिनों से अधिक रहे तो डॉक्टर से सलाह लें",
    ta: "காய்ச்சல் 2 நாட்களுக்கு மேல் நீடித்தால் மருத்துவரை அணுகவும்",
  },
};

export default function CitizenTranslation() {
  const { language, changeLanguage } = useLanguage();
  const [sourceText, setSourceText] = useState("Take one tablet after food");
  const [targetLang, setTargetLang] = useState("hi");

  const translated =
    PHRASEBOOK[sourceText]?.[targetLang] ||
    `[${targetLang.toUpperCase()} preview]: ${sourceText}`;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Multilingual Care"
        title="Health Translation Assistant"
        description="Switch platform language or translate common prescription instructions into Hindi or Tamil."
      />

      <div className="surface-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <Languages className="text-teal-600" size={20} />
            <span className="font-display font-bold text-slate-900 dark:text-white">
              App Display Language
            </span>
          </div>
          <div className="flex gap-2">
            {[
              { code: "en", label: "English" },
              { code: "hi", label: "हिन्दी" },
              { code: "ta", label: "தமிழ்" },
            ].map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => changeLanguage(lang.code)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  language === lang.code
                    ? "bg-teal-600 text-white"
                    : "border border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase text-slate-500">
              Instruction (English)
            </label>
            <select
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              className="input-field mb-3"
            >
              {Object.keys(PHRASEBOOK).map((phrase) => (
                <option key={phrase} value={phrase}>
                  {phrase}
                </option>
              ))}
            </select>
            <textarea
              rows={3}
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              className="input-field resize-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase text-slate-500">
              Translated Guidance
            </label>
            <select
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
              className="input-field mb-3"
            >
              <option value="hi">Hindi (हिन्दी)</option>
              <option value="ta">Tamil (தமிழ்)</option>
            </select>
            <div className="flex min-h-[84px] items-center gap-2.5 rounded-xl border border-teal-200 bg-teal-50/70 p-4 text-sm font-medium text-teal-900 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-200">
              <Sparkles size={17} className="shrink-0 text-teal-600" />
              <span>{translated}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
