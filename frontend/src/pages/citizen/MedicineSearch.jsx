
import { useMemo, useState } from "react";
import {
  Search,
  Pill,
  Heart,
  SlidersHorizontal,
  X,
  Info,
  PackageCheck,
  AlertCircle,
  Check,
} from "lucide-react";

const initialMedicines = [
  {
    id: 1,
    name: "Paracetamol",
    strength: "500 mg",
    category: "Pain Relief",
    description: "Used for temporary relief of mild to moderate pain and fever.",
    availability: "Available",
    price: 15,
    manufacturer: "Generic Pharma",
  },
  {
    id: 2,
    name: "Amoxicillin",
    strength: "500 mg",
    category: "Antibiotic",
    description: "An antibiotic medicine used for certain bacterial infections.",
    availability: "Available",
    price: 45,
    manufacturer: "HealthCare Labs",
  },
  {
    id: 3,
    name: "Cetirizine",
    strength: "10 mg",
    category: "Allergy",
    description: "Used to relieve symptoms of allergies such as sneezing and itching.",
    availability: "Available",
    price: 20,
    manufacturer: "MediLife",
  },
  {
    id: 4,
    name: "Vitamin C",
    strength: "500 mg",
    category: "Vitamins",
    description: "A vitamin supplement that supports normal body functions.",
    availability: "Available",
    price: 60,
    manufacturer: "NutriCare",
  },
  {
    id: 5,
    name: "Ibuprofen",
    strength: "400 mg",
    category: "Pain Relief",
    description: "Used for temporary relief of pain and inflammation.",
    availability: "Low Stock",
    price: 35,
    manufacturer: "Generic Pharma",
  },
  {
    id: 6,
    name: "Azithromycin",
    strength: "500 mg",
    category: "Antibiotic",
    description: "An antibiotic prescribed for certain bacterial infections.",
    availability: "Out of Stock",
    price: 85,
    manufacturer: "MediLife",
  },
  {
    id: 7,
    name: "Loratadine",
    strength: "10 mg",
    category: "Allergy",
    description: "An antihistamine used to relieve allergy symptoms.",
    availability: "Available",
    price: 25,
    manufacturer: "HealthCare Labs",
  },
  {
    id: 8,
    name: "Vitamin D3",
    strength: "1000 IU",
    category: "Vitamins",
    description: "A vitamin supplement that supports bone health.",
    availability: "Available",
    price: 75,
    manufacturer: "NutriCare",
  },
];

const categories = [
  "All",
  "Pain Relief",
  "Antibiotic",
  "Allergy",
  "Vitamins",
];

function MedicineSearch() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [saved, setSaved] = useState([1, 4]);
  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [notice, setNotice] = useState("");

  const filteredMedicines = useMemo(() => {
    return initialMedicines.filter((medicine) => {
      const matchesSearch =
        medicine.name.toLowerCase().includes(search.toLowerCase()) ||
        medicine.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || medicine.category === category;

      const matchesSaved =
        !showSavedOnly || saved.includes(medicine.id);

      return matchesSearch && matchesCategory && matchesSaved;
    });
  }, [search, category, saved, showSavedOnly]);

  const toggleSave = (id) => {
    const isSaved = saved.includes(id);

    setSaved((previous) =>
      isSaved
        ? previous.filter((medicineId) => medicineId !== id)
        : [...previous, id]
    );

    setNotice(isSaved ? "Medicine removed from saved list." : "Medicine saved successfully.");
    setTimeout(() => setNotice(""), 2500);
  };

  const availabilityStyle = (status) => {
    if (status === "Available") {
      return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300";
    }

    if (status === "Low Stock") {
      return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300";
    }

    return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <section>
        <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
          CITIZEN PORTAL
        </p>
        <h1 className="mt-1 text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
          Medicine Search
        </h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Search medicines and explore their basic information.
        </p>
      </section>

      {/* Search */}
      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200">
          Search for a medicine
        </label>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Enter medicine name or category..."
              className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-12 pr-10 text-sm text-gray-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                aria-label="Clear search"
              >
                <X size={18} />
              </button>
            )}
          </div>

          <button
            onClick={() => setShowSavedOnly((previous) => !previous)}
            className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition ${
              showSavedOnly
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-700"
            }`}
          >
            <Heart size={17} />
            {showSavedOnly ? "Show All" : "Saved Medicines"}
          </button>
        </div>
      </section>

      {/* Category filters */}
      <section>
        <div className="mb-3 flex items-center gap-2">
          <SlidersHorizontal size={18} className="text-gray-500" />
          <h2 className="font-semibold text-gray-800 dark:text-white">
            Filter by Category
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                category === item
                  ? "bg-blue-600 text-white"
                  : "border border-gray-200 bg-white text-gray-600 hover:border-blue-400 hover:text-blue-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      {/* Notice */}
      {notice && (
        <div className="flex items-center gap-2 rounded-xl bg-green-50 p-3 text-sm text-green-700 dark:bg-green-900/20 dark:text-green-300">
          <Check size={17} />
          {notice}
        </div>
      )}

      {/* Results */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Available Medicines
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {filteredMedicines.length} medicine(s) found
            </p>
          </div>
        </div>

        {filteredMedicines.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center dark:border-gray-700 dark:bg-gray-800">
            <AlertCircle className="mx-auto text-gray-400" size={35} />
            <h3 className="mt-3 font-semibold text-gray-800 dark:text-white">
              No medicines found
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Try another medicine name or category.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
                setShowSavedOnly(false);
              }}
              className="mt-4 text-sm font-semibold text-blue-600"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredMedicines.map((medicine) => (
              <article
                key={medicine.id}
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-blue-100 p-3 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300">
                      <Pill size={23} />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white">
                        {medicine.name}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {medicine.strength}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleSave(medicine.id)}
                    aria-label={
                      saved.includes(medicine.id)
                        ? "Remove saved medicine"
                        : "Save medicine"
                    }
                    className={`rounded-full p-2 transition ${
                      saved.includes(medicine.id)
                        ? "bg-red-50 text-red-500 dark:bg-red-900/20"
                        : "bg-gray-100 text-gray-500 hover:text-red-500 dark:bg-gray-700"
                    }`}
                  >
                    <Heart
                      size={19}
                      fill={saved.includes(medicine.id) ? "currentColor" : "none"}
                    />
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                    {medicine.category}
                  </span>
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${availabilityStyle(medicine.availability)}`}>
                    {medicine.availability}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-6 text-gray-500 dark:text-gray-400">
                  {medicine.description}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4 dark:border-gray-700">
                  <div>
                    <p className="text-xs text-gray-400">Demo price</p>
                    <p className="font-bold text-gray-900 dark:text-white">
                      ₹{medicine.price}
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedMedicine(medicine)}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    <Info size={16} />
                    Details
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Medicine details modal */}
      {selectedMedicine && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedMedicine(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="medicine-modal-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-800"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-blue-600 dark:text-blue-400">
                  MEDICINE INFORMATION
                </p>
                <h2 id="medicine-modal-title" className="mt-1 text-xl font-bold text-gray-900 dark:text-white">
                  {selectedMedicine.name}
                </h2>
              </div>
              <button
                onClick={() => setSelectedMedicine(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
                aria-label="Close details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-5 space-y-3 text-sm">
              <p className="text-gray-600 dark:text-gray-300">
                <strong>Strength:</strong> {selectedMedicine.strength}
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                <strong>Category:</strong> {selectedMedicine.category}
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                <strong>Manufacturer:</strong> {selectedMedicine.manufacturer}
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                <strong>Demo price:</strong> ₹{selectedMedicine.price}
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                <strong>Sample availability:</strong> {selectedMedicine.availability}
              </p>
              <p className="leading-6 text-gray-600 dark:text-gray-300">
                {selectedMedicine.description}
              </p>
            </div>

            <div className="mt-5 rounded-xl bg-yellow-50 p-3 text-xs leading-5 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200">
              <PackageCheck size={17} className="mb-1" />
              Demo medicine information only. Availability and prices are not live.
              Always consult a qualified healthcare professional before taking medication.
            </div>

            <button
              onClick={() => setSelectedMedicine(null)}
              className="mt-5 w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default MedicineSearch;
