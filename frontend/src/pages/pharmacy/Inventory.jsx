
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Plus,
  Minus,
  Package,
  Pill,
  Boxes,
  AlertTriangle,
  XCircle,
  RotateCcw,
  CalendarDays,
  Filter,
} from "lucide-react";
import useLanguage from "../../hooks/useLanguage";

const translations = {
  en: {
    title: "Medicine Inventory",
    subtitle: "Manage and monitor your pharmacy medicine stock.",
    addMedicine: "Add Medicine",
    totalMedicines: "Total Medicines",
    available: "Available Stock",
    lowStock: "Low Stock",
    outOfStock: "Out of Stock",
    search: "Search medicine by name or batch...",
    allCategories: "All Categories",
    allStatus: "All Stock Status",
    category: "Category",
    status: "Stock Status",
    medicine: "Medicine",
    batch: "Batch Number",
    expiry: "Expiry Date",
    price: "Price",
    quantity: "Quantity",
    actions: "Stock Update",
    pain: "Pain Relief",
    antibiotics: "Antibiotics",
    vitamins: "Vitamins",
    allergy: "Allergy",
    other: "Other",
    inStock: "In Stock",
    low: "Low Stock",
    out: "Out of Stock",
    noResults: "No medicines found",
    noResultsDesc: "Try changing your search or filters.",
    showing: "Showing",
    medicines: "medicines",
    reset: "Reset Filters",
    demo: "Inventory data is currently sample data for frontend demonstration.",
    expiredSoon: "Expiring Soon",
    stockUpdated: "Stock quantity updated.",
    increase: "Increase stock",
    decrease: "Decrease stock",
    decreaseDisabled: "Stock cannot be negative",
  },
  hi: {
    title: "दवा इन्वेंटरी",
    subtitle: "अपनी फार्मेसी के दवा स्टॉक को प्रबंधित और मॉनिटर करें।",
    addMedicine: "दवा जोड़ें",
    totalMedicines: "कुल दवाइयाँ",
    available: "उपलब्ध स्टॉक",
    lowStock: "कम स्टॉक",
    outOfStock: "स्टॉक समाप्त",
    search: "दवा का नाम या बैच खोजें...",
    allCategories: "सभी श्रेणियाँ",
    allStatus: "सभी स्टॉक स्थितियाँ",
    category: "श्रेणी",
    status: "स्टॉक स्थिति",
    medicine: "दवा",
    batch: "बैच नंबर",
    expiry: "समाप्ति तिथि",
    price: "कीमत",
    quantity: "मात्रा",
    actions: "स्टॉक अपडेट",
    pain: "दर्द निवारक",
    antibiotics: "एंटीबायोटिक्स",
    vitamins: "विटामिन",
    allergy: "एलर्जी",
    other: "अन्य",
    inStock: "स्टॉक उपलब्ध",
    low: "कम स्टॉक",
    out: "स्टॉक समाप्त",
    noResults: "कोई दवा नहीं मिली",
    noResultsDesc: "अपनी खोज या फ़िल्टर बदलकर देखें।",
    showing: "दिखाई जा रही हैं",
    medicines: "दवाइयाँ",
    reset: "फ़िल्टर रीसेट करें",
    demo: "इन्वेंटरी डेटा अभी फ्रंटएंड प्रदर्शन के लिए नमूना डेटा है।",
    expiredSoon: "जल्द समाप्त होगी",
    stockUpdated: "स्टॉक की मात्रा अपडेट हुई।",
    increase: "स्टॉक बढ़ाएँ",
    decrease: "स्टॉक घटाएँ",
    decreaseDisabled: "स्टॉक शून्य से कम नहीं हो सकता",
  },
  ta: {
    title: "மருந்து இருப்பு",
    subtitle: "உங்கள் மருந்தக மருந்து இருப்பை நிர்வகித்து கண்காணிக்கவும்.",
    addMedicine: "மருந்தைச் சேர்க்கவும்",
    totalMedicines: "மொத்த மருந்துகள்",
    available: "கிடைக்கும் இருப்பு",
    lowStock: "குறைந்த இருப்பு",
    outOfStock: "இருப்பு இல்லை",
    search: "மருந்து பெயர் அல்லது தொகுதி எண்ணைத் தேடவும்...",
    allCategories: "அனைத்து வகைகள்",
    allStatus: "அனைத்து இருப்பு நிலைகள்",
    category: "வகை",
    status: "இருப்பு நிலை",
    medicine: "மருந்து",
    batch: "தொகுதி எண்",
    expiry: "காலாவதி தேதி",
    price: "விலை",
    quantity: "அளவு",
    actions: "இருப்பைப் புதுப்பிக்கவும்",
    pain: "வலி நிவாரணி",
    antibiotics: "நுண்ணுயிர் எதிர்ப்பிகள்",
    vitamins: "வைட்டமின்கள்",
    allergy: "ஒவ்வாமை",
    other: "மற்றவை",
    inStock: "இருப்பில் உள்ளது",
    low: "குறைந்த இருப்பு",
    out: "இருப்பு இல்லை",
    noResults: "மருந்துகள் எதுவும் இல்லை",
    noResultsDesc: "தேடல் அல்லது வடிகட்டிகளை மாற்றவும்.",
    showing: "காட்டப்படுவது",
    medicines: "மருந்துகள்",
    reset: "வடிகட்டிகளை மீட்டமைக்கவும்",
    demo: "இருப்பு தரவு தற்போது மாதிரி தரவாகும்.",
    expiredSoon: "விரைவில் காலாவதியாகும்",
    stockUpdated: "இருப்பு அளவு புதுப்பிக்கப்பட்டது.",
    increase: "இருப்பை அதிகரிக்கவும்",
    decrease: "இருப்பைக் குறைக்கவும்",
    decreaseDisabled: "இருப்பு எதிர்மறையாக இருக்க முடியாது",
  },
};

const initialMedicines = [
  {
    id: 1,
    name: "Paracetamol",
    strength: "500 mg",
    category: "pain",
    batch: "PCM-2026-01",
    expiry: "2027-08-15",
    price: 25,
    quantity: 120,
  },
  {
    id: 2,
    name: "Amoxicillin",
    strength: "250 mg",
    category: "antibiotics",
    batch: "AMX-2026-04",
    expiry: "2027-04-20",
    price: 85,
    quantity: 12,
  },
  {
    id: 3,
    name: "Vitamin C",
    strength: "500 mg",
    category: "vitamins",
    batch: "VTC-2026-02",
    expiry: "2027-12-10",
    price: 60,
    quantity: 5,
  },
  {
    id: 4,
    name: "Cetirizine",
    strength: "10 mg",
    category: "allergy",
    batch: "CTZ-2026-03",
    expiry: "2027-06-12",
    price: 35,
    quantity: 75,
  },
  {
    id: 5,
    name: "Ibuprofen",
    strength: "400 mg",
    category: "pain",
    batch: "IBU-2026-05",
    expiry: "2027-09-18",
    price: 45,
    quantity: 0,
  },
  {
    id: 6,
    name: "Azithromycin",
    strength: "500 mg",
    category: "antibiotics",
    batch: "AZT-2026-02",
    expiry: "2027-03-25",
    price: 110,
    quantity: 42,
  },
  {
    id: 7,
    name: "Multivitamin",
    strength: "Tablets",
    category: "vitamins",
    batch: "MVT-2026-01",
    expiry: "2027-11-30",
    price: 150,
    quantity: 90,
  },
  {
    id: 8,
    name: "ORS",
    strength: "21 g",
    category: "other",
    batch: "ORS-2026-06",
    expiry: "2027-01-15",
    price: 20,
    quantity: 18,
  },
];

const categoryColors = {
  pain: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  antibiotics:
    "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
  vitamins:
    "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
  allergy:
    "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300",
  other:
    "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300",
};

function getStockStatus(quantity) {
  if (quantity === 0) return "out";
  if (quantity <= 15) return "low";
  return "available";
}

function Inventory() {
  const { language } = useLanguage();

  const t = (key) =>
    translations[language]?.[key] || translations.en[key] || key;

  const [medicines, setMedicines] = useState(initialMedicines);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [notice, setNotice] = useState("");

  const stats = useMemo(() => {
    return {
      total: medicines.length,
      available: medicines.filter((m) => m.quantity > 15).length,
      low: medicines.filter(
        (m) => m.quantity > 0 && m.quantity <= 15
      ).length,
      out: medicines.filter((m) => m.quantity === 0).length,
    };
  }, [medicines]);

  const filteredMedicines = useMemo(() => {
    return medicines.filter((medicine) => {
      const searchMatch =
        medicine.name.toLowerCase().includes(search.toLowerCase()) ||
        medicine.batch.toLowerCase().includes(search.toLowerCase());

      const categoryMatch =
        categoryFilter === "all" ||
        medicine.category === categoryFilter;

      const statusMatch =
        statusFilter === "all" ||
        getStockStatus(medicine.quantity) === statusFilter;

      return searchMatch && categoryMatch && statusMatch;
    });
  }, [medicines, search, categoryFilter, statusFilter]);

  const updateStock = (id, change) => {
    setMedicines((current) =>
      current.map((medicine) => {
        if (medicine.id !== id) return medicine;

        return {
          ...medicine,
          quantity: Math.max(0, medicine.quantity + change),
        };
      })
    );

    setNotice(t("stockUpdated"));
    window.setTimeout(() => setNotice(""), 2000);
  };

  const resetFilters = () => {
    setSearch("");
    setCategoryFilter("all");
    setStatusFilter("all");
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat(
      language === "hi"
        ? "hi-IN"
        : language === "ta"
          ? "ta-IN"
          : "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    ).format(new Date(`${date}T00:00:00`));
  };

  const statusStyles = {
    available:
      "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
    low: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
    out: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
  };

  const statusLabels = {
    available: "inStock",
    low: "low",
    out: "out",
  };

  return (
    <div className="space-y-7">
      {/* Header */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
            {t("title")}
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            {t("subtitle")}
          </p>
        </div>

        <Link
          to="/pharmacy/medicines"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <Plus size={18} />
          {t("addMedicine")}
        </Link>
      </section>

      {/* Notification */}
      {notice && (
        <div
          role="status"
          className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 dark:border-green-800 dark:bg-green-900/20 dark:text-green-300"
        >
          {notice}
        </div>
      )}

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "totalMedicines",
            value: stats.total,
            icon: Pill,
            color:
              "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300",
          },
          {
            label: "available",
            value: stats.available,
            icon: Boxes,
            color:
              "bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-300",
          },
          {
            label: "lowStock",
            value: stats.low,
            icon: AlertTriangle,
            color:
              "bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-300",
          },
          {
            label: "outOfStock",
            value: stats.out,
            icon: XCircle,
            color:
              "bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-300",
          },
        ].map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {t(stat.label)}
                </p>

                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={22} />
                </div>
              </div>

              <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
                {stat.value}
              </h2>
            </div>
          );
        })}
      </section>

      {/* Filters */}
      <section className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
        <div className="mb-4 flex items-center gap-2">
          <Filter size={19} className="text-blue-600" />
          <h2 className="font-semibold text-gray-900 dark:text-white">
            {t("status")} / {t("category")}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("search")}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:focus:ring-blue-900"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none focus:border-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
          >
            <option value="all">{t("allCategories")}</option>
            <option value="pain">{t("pain")}</option>
            <option value="antibiotics">{t("antibiotics")}</option>
            <option value="vitamins">{t("vitamins")}</option>
            <option value="allergy">{t("allergy")}</option>
            <option value="other">{t("other")}</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none focus:border-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
          >
            <option value="all">{t("allStatus")}</option>
            <option value="available">{t("inStock")}</option>
            <option value="low">{t("low")}</option>
            <option value="out">{t("out")}</option>
          </select>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {t("showing")}{" "}
            <span className="font-semibold text-gray-800 dark:text-white">
              {filteredMedicines.length}
            </span>{" "}
            {t("medicines")}
          </p>

          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400"
          >
            <RotateCcw size={15} />
            {t("reset")}
          </button>
        </div>
      </section>

      {/* Inventory Table */}
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-gray-700">
          <div>
            <h2 className="font-semibold text-gray-900 dark:text-white">
              {t("title")}
            </h2>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              {t("quantity")} and {t("status")}
            </p>
          </div>

          <Package size={22} className="text-blue-600" />
        </div>

        {filteredMedicines.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <Package
              size={42}
              className="mx-auto text-gray-300 dark:text-gray-600"
            />

            <h3 className="mt-4 font-semibold text-gray-800 dark:text-white">
              {t("noResults")}
            </h3>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              {t("noResultsDesc")}
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 text-sm font-semibold text-blue-600 dark:text-blue-400"
            >
              {t("reset")}
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-xs uppercase text-gray-500 dark:border-gray-700 dark:bg-gray-700/40 dark:text-gray-400">
                  <th className="px-5 py-4 font-semibold">{t("medicine")}</th>
                  <th className="px-4 py-4 font-semibold">{t("category")}</th>
                  <th className="px-4 py-4 font-semibold">{t("batch")}</th>
                  <th className="px-4 py-4 font-semibold">{t("expiry")}</th>
                  <th className="px-4 py-4 font-semibold">{t("price")}</th>
                  <th className="px-4 py-4 font-semibold">{t("quantity")}</th>
                  <th className="px-4 py-4 font-semibold">{t("status")}</th>
                  <th className="px-4 py-4 font-semibold">{t("actions")}</th>
                </tr>
              </thead>

              <tbody>
                {filteredMedicines.map((medicine) => {
                  const status = getStockStatus(medicine.quantity);

                  return (
                    <tr
                      key={medicine.id}
                      className="border-b border-gray-100 last:border-0 hover:bg-gray-50/70 dark:border-gray-700 dark:hover:bg-gray-700/20"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="rounded-lg bg-blue-100 p-2 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300">
                            <Pill size={19} />
                          </div>

                          <div>
                            <p className="font-semibold text-gray-800 dark:text-white">
                              {medicine.name}
                            </p>
                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                              {medicine.strength}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${categoryColors[medicine.category]}`}
                        >
                          {t(medicine.category)}
                        </span>
                      </td>

                      <td className="px-4 py-4 text-gray-600 dark:text-gray-300">
                        {medicine.batch}
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-300">
                          <CalendarDays size={14} className="text-gray-400" />
                          {formatDate(medicine.expiry)}
                        </span>
                      </td>

                      <td className="px-4 py-4 font-medium text-gray-800 dark:text-white">
                        ₹{medicine.price.toFixed(2)}
                      </td>

                      <td className="px-4 py-4 font-semibold text-gray-800 dark:text-white">
                        {medicine.quantity}
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${statusStyles[status]}`}
                        >
                          {t(statusLabels[status])}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateStock(medicine.id, -1)}
                            disabled={medicine.quantity === 0}
                            title={t("decrease")}
                            aria-label={`${t("decrease")} ${medicine.name}`}
                            className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-30 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-red-900/20"
                          >
                            <Minus size={15} />
                          </button>

                          <button
                            type="button"
                            onClick={() => updateStock(medicine.id, 1)}
                            title={t("increase")}
                            aria-label={`${t("increase")} ${medicine.name}`}
                            className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:border-green-300 hover:bg-green-50 hover:text-green-600 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-green-900/20"
                          >
                            <Plus size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <p className="text-xs text-gray-400">{t("demo")}</p>
    </div>
  );
}

export default Inventory;
