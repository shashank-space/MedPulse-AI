
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  Search,
  Bookmark,
  BookmarkCheck,
  ShieldCheck,
  HeartPulse,
  Pill,
  CalendarClock,
  Droplets,
  ArrowRight,
  X,
  Info,
  Stethoscope,
  CheckCircle2,
  Lightbulb,
} from "lucide-react";

const recommendations = [
  {
    id: 1,
    title: "Follow safe medicine practices",
    category: "Medicine Safety",
    description:
      "Learn how to check medicine labels, expiry dates, and storage instructions before use.",
    details:
      "Always read the medicine label and follow the instructions provided by your doctor or pharmacist. Check the expiry date, keep medicines in their recommended storage conditions, and never share prescription medicines with others.",
    icon: ShieldCheck,
    color: "blue",
    tag: "Important",
  },
  {
    id: 2,
    title: "Maintain a regular medicine routine",
    category: "Adherence",
    description:
      "Organise your prescribed medicines and use reminders to avoid missing scheduled doses.",
    details:
      "If you have been prescribed medicines, follow the schedule given by your healthcare professional. A medicine reminder or written schedule can help you stay organised. Ask your doctor or pharmacist what to do if you miss a dose.",
    icon: CalendarClock,
    color: "purple",
    tag: "Daily Habit",
  },
  {
    id: 3,
    title: "Stay hydrated throughout the day",
    category: "Preventive Care",
    description:
      "Maintain healthy hydration habits according to your activity level and health needs.",
    details:
      "Drink fluids regularly throughout the day. Your hydration needs may vary depending on weather, physical activity, age, and health conditions. Follow any fluid restrictions given by your healthcare professional.",
    icon: Droplets,
    color: "cyan",
    tag: "Wellness",
  },
  {
    id: 4,
    title: "Consult before taking antibiotics",
    category: "Medicine Safety",
    description:
      "Antibiotics should only be used when prescribed by a qualified healthcare professional.",
    details:
      "Antibiotics treat certain bacterial infections and do not work against viral infections such as common colds. Do not self-medicate, use leftover antibiotics, or share them with others. Follow your prescriber's instructions.",
    icon: Pill,
    color: "orange",
    tag: "Important",
  },
  {
    id: 5,
    title: "Schedule regular health check-ups",
    category: "Preventive Care",
    description:
      "Routine health check-ups can help identify health concerns and support preventive care.",
    details:
      "Discuss appropriate health screenings and check-ups with your healthcare professional. The right schedule depends on your age, medical history, risk factors, and local health guidance.",
    icon: HeartPulse,
    color: "pink",
    tag: "Health Tip",
  },
  {
    id: 6,
    title: "Ask your pharmacist about medicine storage",
    category: "Medicine Safety",
    description:
      "Understand how temperature, moisture, and sunlight can affect medicines.",
    details:
      "Different medicines have different storage requirements. Some need refrigeration, while others should be kept at room temperature. Follow the package instructions and ask your pharmacist if you are unsure.",
    icon: Stethoscope,
    color: "green",
    tag: "Useful Tip",
  },
];

const categories = [
  "All",
  "Medicine Safety",
  "Preventive Care",
  "Adherence",
];

const colorStyles = {
  blue: {
    icon: "bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400",
    tag: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  },
  purple: {
    icon: "bg-purple-100 text-purple-600 dark:bg-purple-500/15 dark:text-purple-400",
    tag: "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300",
  },
  cyan: {
    icon: "bg-cyan-100 text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-400",
    tag: "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300",
  },
  orange: {
    icon: "bg-orange-100 text-orange-600 dark:bg-orange-500/15 dark:text-orange-400",
    tag: "bg-orange-50 text-orange-700 dark:bg-orange-500/10 dark:text-orange-300",
  },
  pink: {
    icon: "bg-pink-100 text-pink-600 dark:bg-pink-500/15 dark:text-pink-400",
    tag: "bg-pink-50 text-pink-700 dark:bg-pink-500/10 dark:text-pink-300",
  },
  green: {
    icon: "bg-green-100 text-green-600 dark:bg-green-500/15 dark:text-green-400",
    tag: "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-300",
  },
};

function getSavedRecommendations() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("medpulse_saved_recommendations") || "[]"
    );

    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function Recommendations() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [savedIds, setSavedIds] = useState(getSavedRecommendations);
  const [selectedRecommendation, setSelectedRecommendation] = useState(null);
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  useEffect(() => {
    localStorage.setItem(
      "medpulse_saved_recommendations",
      JSON.stringify(savedIds)
    );
  }, [savedIds]);

  const filteredRecommendations = useMemo(() => {
    return recommendations.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;

      const matchesSaved = !showSavedOnly || savedIds.includes(item.id);

      return matchesSearch && matchesCategory && matchesSaved;
    });
  }, [search, activeCategory, showSavedOnly, savedIds]);

  const toggleSave = (id) => {
    setSavedIds((previous) =>
      previous.includes(id)
        ? previous.filter((savedId) => savedId !== id)
        : [...previous, id]
    );
  };

  return (
    <div className="space-y-7 pb-8">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-purple-600 dark:text-purple-400">
            <Sparkles size={17} />
            MedPulse AI
          </div>

          <h1 className="text-2xl font-bold text-slate-800 dark:text-white md:text-3xl">
            Health Recommendations
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 md:text-base">
            Explore helpful health awareness and medicine safety tips.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-xl bg-purple-50 px-4 py-3 text-sm font-medium text-purple-700 dark:bg-purple-500/10 dark:text-purple-300 sm:self-auto">
          <Sparkles size={18} />
          AI Demo Insights
        </div>
      </div>

      {/* AI information banner */}
      <div className="rounded-2xl border border-purple-100 bg-gradient-to-r from-purple-50 to-blue-50 p-5 dark:border-purple-500/20 dark:from-purple-500/10 dark:to-blue-500/10 md:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-purple-600 shadow-sm dark:bg-slate-800 dark:text-purple-400">
            <Lightbulb size={25} />
          </div>

          <div className="flex-1">
            <h2 className="font-semibold text-slate-800 dark:text-white">
              Your health awareness corner
            </h2>
            <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
              Discover general health education, medicine safety information,
              and useful wellness habits.
            </p>
          </div>

          <Link
            to="/citizen/chatbot"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-purple-700"
          >
            Ask AI Assistant
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Available Tips
            </p>
            <Lightbulb className="text-amber-500" size={21} />
          </div>
          <h3 className="mt-3 text-2xl font-bold text-slate-800 dark:text-white">
            {recommendations.length}
          </h3>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Saved Tips
            </p>
            <Bookmark className="text-purple-500" size={21} />
          </div>
          <h3 className="mt-3 text-2xl font-bold text-slate-800 dark:text-white">
            {savedIds.length}
          </h3>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Categories
            </p>
            <CheckCircle2 className="text-green-500" size={21} />
          </div>
          <h3 className="mt-3 text-2xl font-bold text-slate-800 dark:text-white">
            {categories.length - 1}
          </h3>
        </div>
      </div>

      {/* Search and filters */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800 md:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search
              size={19}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search health recommendations..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100 dark:border-slate-600 dark:bg-slate-900 dark:text-white dark:focus:ring-purple-500/20"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowSavedOnly((previous) => !previous)}
            className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition ${
              showSavedOnly
                ? "border-purple-600 bg-purple-600 text-white"
                : "border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
            }`}
          >
            <Bookmark size={17} />
            {showSavedOnly ? "Showing Saved" : "Saved Only"}
          </button>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                activeCategory === category
                  ? "bg-purple-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-purple-50 hover:text-purple-700 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-purple-500/10 dark:hover:text-purple-300"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Recommendation cards */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">
            Recommended for Awareness
          </h2>
          <span className="text-sm text-slate-500 dark:text-slate-400">
            {filteredRecommendations.length} results
          </span>
        </div>

        {filteredRecommendations.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredRecommendations.map((item) => {
              const Icon = item.icon;
              const styles = colorStyles[item.color];
              const isSaved = savedIds.includes(item.id);

              return (
                <div
                  key={item.id}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 transition duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${styles.icon}`}
                    >
                      <Icon size={24} />
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleSave(item.id)}
                      aria-label={
                        isSaved
                          ? "Remove saved recommendation"
                          : "Save recommendation"
                      }
                      title={isSaved ? "Remove saved tip" : "Save tip"}
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-purple-50 hover:text-purple-600 dark:hover:bg-purple-500/10 dark:hover:text-purple-400"
                    >
                      {isSaved ? (
                        <BookmarkCheck size={21} />
                      ) : (
                        <Bookmark size={21} />
                      )}
                    </button>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${styles.tag}`}
                    >
                      {item.category}
                    </span>
                    <span className="text-xs text-slate-400">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-slate-800 dark:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
                    {item.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => setSelectedRecommendation(item)}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-purple-200 px-4 py-3 text-sm font-semibold text-purple-700 transition hover:bg-purple-50 dark:border-purple-500/30 dark:text-purple-300 dark:hover:bg-purple-500/10"
                  >
                    Read More
                    <ArrowRight size={16} />
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center dark:border-slate-600 dark:bg-slate-800">
            <Search
              size={35}
              className="mx-auto text-slate-400"
            />
            <h3 className="mt-4 font-semibold text-slate-800 dark:text-white">
              No recommendations found
            </h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Try another search or change your selected category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
                setShowSavedOnly(false);
              }}
              className="mt-4 rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-700"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Safety notice */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-500/20 dark:bg-amber-500/5">
        <Info
          size={20}
          className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-400"
        />
        <div>
          <h3 className="text-sm font-semibold text-amber-800 dark:text-amber-300">
            Important Health Notice
          </h3>
          <p className="mt-1 text-sm leading-6 text-amber-700 dark:text-amber-200/80">
            These are general educational tips and demo recommendations.
            They are not medical advice, diagnosis, or prescriptions.
            Consult a qualified healthcare professional before making
            decisions about medicines or treatment.
          </p>
        </div>
      </div>

      {/* Recommendation details modal */}
      {selectedRecommendation && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedRecommendation(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="recommendation-title"
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700 dark:bg-purple-500/10 dark:text-purple-300">
                  {selectedRecommendation.category}
                </span>
                <h2
                  id="recommendation-title"
                  className="mt-4 text-xl font-bold text-slate-800 dark:text-white"
                >
                  {selectedRecommendation.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedRecommendation(null)}
                aria-label="Close details"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                <X size={21} />
              </button>
            </div>

            <p className="mt-5 text-sm leading-7 text-slate-600 dark:text-slate-300">
              {selectedRecommendation.details}
            </p>

            <div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-800 dark:bg-amber-500/10 dark:text-amber-200">
              This information is educational only. Consult a healthcare
              professional for advice about your personal health.
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => toggleSave(selectedRecommendation.id)}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-purple-200 px-4 py-3 text-sm font-semibold text-purple-700 hover:bg-purple-50 dark:border-purple-500/30 dark:text-purple-300 dark:hover:bg-purple-500/10"
              >
                {savedIds.includes(selectedRecommendation.id) ? (
                  <>
                    <BookmarkCheck size={17} />
                    Saved
                  </>
                ) : (
                  <>
                    <Bookmark size={17} />
                    Save Tip
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setSelectedRecommendation(null)}
                className="flex-1 rounded-xl bg-purple-600 px-4 py-3 text-sm font-semibold text-white hover:bg-purple-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Recommendations;
