
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
  Pill,
  Package,
  AlertTriangle,
  CheckCircle,
  CalendarDays,
  IndianRupee,
  RotateCcw,
} from "lucide-react";
import useLanguage from "../../hooks/useLanguage";

const translations = {
  en: {
    title: "Medicine Management",
    subtitle: "Manage your pharmacy medicine catalog.",
    addMedicine: "Add Medicine",
    search: "Search medicine or batch number...",
    allCategories: "All Categories",
    allStock: "All Stock Status",
    available: "Available",
    lowStock: "Low Stock",
    outOfStock: "Out of Stock",
    total: "Total Medicines",
    categories: "Categories",
    stock: "Stock",
    medicine: "Medicine",
    category: "Category",
    batch: "Batch No.",
    expiry: "Expiry Date",
    price: "Price",
    quantity: "Quantity",
    status: "Status",
    actions: "Actions",
    pain: "Pain Relief",
    antibiotics: "Antibiotics",
    vitamins: "Vitamins",
    allergy: "Allergy",
    other: "Other",
    addTitle: "Add New Medicine",
    editTitle: "Edit Medicine",
    name: "Medicine Name",
    strength: "Strength",
    selectCategory: "Select Category",
    batchNumber: "Batch Number",
    priceLabel: "Price (₹)",
    quantityLabel: "Quantity",
    save: "Save Medicine",
    update: "Update Medicine",
    cancel: "Cancel",
    noMedicines: "No medicines found.",
    reset: "Reset Filters",
    required: "Please fill in all required fields.",
    deleteConfirm: "Are you sure you want to delete this medicine?",
    demo: "Demo mode: Changes are saved in this browser only.",
    expired: "Expired",
    expiring: "Expiring Soon",
    normal: "Normal",
  },
  hi: {
    title: "दवा प्रबंधन",
    subtitle: "अपनी फार्मेसी की दवाओं का प्रबंधन करें।",
    addMedicine: "दवा जोड़ें",
    search: "दवा या बैच नंबर खोजें...",
    allCategories: "सभी श्रेणियां",
    allStock: "सभी स्टॉक स्थिति",
    available: "उपलब्ध",
    lowStock: "कम स्टॉक",
    outOfStock: "स्टॉक समाप्त",
    total: "कुल दवाएं",
    categories: "श्रेणियां",
    stock: "स्टॉक",
    medicine: "दवा",
    category: "श्रेणी",
    batch: "बैच नंबर",
    expiry: "समाप्ति तिथि",
    price: "कीमत",
    quantity: "मात्रा",
    status: "स्थिति",
    actions: "कार्य",
    pain: "दर्द निवारक",
    antibiotics: "एंटीबायोटिक्स",
    vitamins: "विटामिन",
    allergy: "एलर्जी",
    other: "अन्य",
    addTitle: "नई दवा जोड़ें",
    editTitle: "दवा संपादित करें",
    name: "दवा का नाम",
    strength: "ताकत",
    selectCategory: "श्रेणी चुनें",
    batchNumber: "बैच नंबर",
    priceLabel: "कीमत (₹)",
    quantityLabel: "मात्रा",
    save: "दवा सेव करें",
    update: "दवा अपडेट करें",
    cancel: "रद्द करें",
    noMedicines: "कोई दवा नहीं मिली।",
    reset: "फ़िल्टर रीसेट करें",
    required: "कृपया सभी आवश्यक फ़ील्ड भरें।",
    deleteConfirm: "क्या आप इस दवा को हटाना चाहते हैं?",
    demo: "डेमो मोड: बदलाव केवल इसी ब्राउज़र में सेव होंगे।",
    expired: "समाप्त",
    expiring: "जल्द समाप्त",
    normal: "सामान्य",
  },
  ta: {
    title: "மருந்து மேலாண்மை",
    subtitle: "மருந்தக மருந்துப் பட்டியலை நிர்வகிக்கவும்.",
    addMedicine: "மருந்தைச் சேர்",
    search: "மருந்து அல்லது தொகுதி எண்ணைத் தேடுங்கள்...",
    allCategories: "அனைத்து வகைகள்",
    allStock: "அனைத்து இருப்பு நிலைகள்",
    available: "கிடைக்கிறது",
    lowStock: "குறைந்த இருப்பு",
    outOfStock: "இருப்பு இல்லை",
    total: "மொத்த மருந்துகள்",
    categories: "வகைகள்",
    stock: "இருப்பு",
    medicine: "மருந்து",
    category: "வகை",
    batch: "தொகுதி எண்",
    expiry: "காலாவதி தேதி",
    price: "விலை",
    quantity: "அளவு",
    status: "நிலை",
    actions: "செயல்கள்",
    pain: "வலி நிவாரணி",
    antibiotics: "ஆண்டிபயாடிக்",
    vitamins: "வைட்டமின்கள்",
    allergy: "ஒவ்வாமை",
    other: "மற்றவை",
    addTitle: "புதிய மருந்தைச் சேர்",
    editTitle: "மருந்தைத் திருத்து",
    name: "மருந்தின் பெயர்",
    strength: "வலிமை",
    selectCategory: "வகையைத் தேர்ந்தெடுக்கவும்",
    batchNumber: "தொகுதி எண்",
    priceLabel: "விலை (₹)",
    quantityLabel: "அளவு",
    save: "மருந்தைச் சேமி",
    update: "மருந்தைப் புதுப்பி",
    cancel: "ரத்து செய்",
    noMedicines: "மருந்துகள் எதுவும் இல்லை.",
    reset: "வடிகட்டிகளை மீட்டமை",
    required: "தேவையான அனைத்து விவரங்களையும் நிரப்பவும்.",
    deleteConfirm: "இந்த மருந்தை நீக்க விரும்புகிறீர்களா?",
    demo: "டெமோ: மாற்றங்கள் இந்த உலாவியில் மட்டுமே சேமிக்கப்படும்.",
    expired: "காலாவதியானது",
    expiring: "விரைவில் காலாவதியாகும்",
    normal: "சாதாரணம்",
  },
};

const initialMedicines = [
  { id: 1, name: "Paracetamol", strength: "500 mg", category: "pain", batch: "PCM2401", expiry: "2027-08-15", price: 25, quantity: 120 },
  { id: 2, name: "Amoxicillin", strength: "250 mg", category: "antibiotics", batch: "AMX2402", expiry: "2027-05-20", price: 85, quantity: 8 },
  { id: 3, name: "Vitamin C", strength: "500 mg", category: "vitamins", batch: "VTC2403", expiry: "2027-11-10", price: 60, quantity: 75 },
  { id: 4, name: "Cetirizine", strength: "10 mg", category: "allergy", batch: "CTZ2404", expiry: "2027-03-12", price: 18, quantity: 0 },
  { id: 5, name: "Ibuprofen", strength: "400 mg", category: "pain", batch: "IBU2405", expiry: "2026-12-18", price: 35, quantity: 42 },
  { id: 6, name: "Azithromycin", strength: "500 mg", category: "antibiotics", batch: "AZT2406", expiry: "2027-09-25", price: 110, quantity: 14 },
  { id: 7, name: "Multivitamin", strength: "Daily", category: "vitamins", batch: "MVT2407", expiry: "2027-06-30", price: 95, quantity: 55 },
  { id: 8, name: "ORS", strength: "21 g", category: "other", batch: "ORS2408", expiry: "2026-11-30", price: 22, quantity: 5 },
];

const emptyForm = {
  name: "",
  strength: "",
  category: "",
  batch: "",
  expiry: "",
  price: "",
  quantity: "",
};

function getStockStatus(quantity) {
  if (quantity === 0) return "out";
  if (quantity <= 15) return "low";
  return "available";
}

function getExpiryStatus(expiry) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expiryDate = new Date(`${expiry}T00:00:00`);
  const daysLeft = Math.ceil((expiryDate - today) / 86400000);

  if (daysLeft < 0) return "expired";
  if (daysLeft <= 90) return "expiring";
  return "normal";
}

function Medicines() {
  const { language } = useLanguage();
  const t = (key) => translations[language]?.[key] || translations.en[key] || key;

  const [medicines, setMedicines] = useState(() => {
    try {
      const saved = localStorage.getItem("medpulse_pharmacy_medicines");
      return saved ? JSON.parse(saved) : initialMedicines;
    } catch {
      return initialMedicines;
    }
  });

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [stockFilter, setStockFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("medpulse_pharmacy_medicines", JSON.stringify(medicines));
  }, [medicines]);

  const filteredMedicines = useMemo(() => {
    return medicines.filter((medicine) => {
      const matchesSearch =
        medicine.name.toLowerCase().includes(search.toLowerCase()) ||
        medicine.batch.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        categoryFilter === "all" || medicine.category === categoryFilter;

      const matchesStock =
        stockFilter === "all" ||
        getStockStatus(Number(medicine.quantity)) === stockFilter;

      return matchesSearch && matchesCategory && matchesStock;
    });
  }, [medicines, search, categoryFilter, stockFilter]);

  const availableCount = medicines.filter((m) => Number(m.quantity) > 15).length;
  const lowCount = medicines.filter((m) => Number(m.quantity) > 0 && Number(m.quantity) <= 15).length;
  const outCount = medicines.filter((m) => Number(m.quantity) === 0).length;

  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setModalOpen(true);
  };

  const openEditModal = (medicine) => {
    setEditingId(medicine.id);
    setForm({
      name: medicine.name,
      strength: medicine.strength,
      category: medicine.category,
      batch: medicine.batch,
      expiry: medicine.expiry,
      price: String(medicine.price),
      quantity: String(medicine.quantity),
    });
    setError("");
    setModalOpen(true);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.strength.trim() ||
      !form.category ||
      !form.batch.trim() ||
      !form.expiry ||
      form.price === "" ||
      form.quantity === ""
    ) {
      setError(t("required"));
      return;
    }

    const price = Number(form.price);
    const quantity = Number(form.quantity);

    if (!Number.isFinite(price) || price < 0 || !Number.isInteger(quantity) || quantity < 0) {
      setError(t("required"));
      return;
    }

    const duplicateBatch = medicines.some(
      (medicine) =>
        medicine.batch.toLowerCase() === form.batch.trim().toLowerCase() &&
        medicine.id !== editingId
    );

    if (duplicateBatch) {
      setError("This batch number already exists.");
      return;
    }

    const medicineData = {
      id: editingId ?? Date.now(),
      name: form.name.trim(),
      strength: form.strength.trim(),
      category: form.category,
      batch: form.batch.trim(),
      expiry: form.expiry,
      price,
      quantity,
    };

    if (editingId !== null) {
      setMedicines((current) =>
        current.map((medicine) =>
          medicine.id === editingId ? medicineData : medicine
        )
      );
    } else {
      setMedicines((current) => [medicineData, ...current]);
    }

    setModalOpen(false);
    setForm(emptyForm);
    setEditingId(null);
    setError("");
  };

  const deleteMedicine = (id) => {
    if (!window.confirm(t("deleteConfirm"))) return;
    setMedicines((current) => current.filter((medicine) => medicine.id !== id));
  };

  const resetFilters = () => {
    setSearch("");
    setCategoryFilter("all");
    setStockFilter("all");
  };

  const stockLabel = (status) => {
    if (status === "available") return t("available");
    if (status === "low") return t("lowStock");
    return t("outOfStock");
  };

  const stockStyle = (status) => {
    if (status === "available") return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400";
    if (status === "low") return "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400";
    return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";
  };

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
            {t("title")}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t("subtitle")}
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <Plus size={18} />
          {t("addMedicine")}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard icon={Pill} label={t("total")} value={medicines.length} />
        <SummaryCard icon={CheckCircle} label={t("available")} value={availableCount} color="green" />
        <SummaryCard icon={AlertTriangle} label={t("lowStock")} value={lowCount} color="amber" />
        <SummaryCard icon={Package} label={t("outOfStock")} value={outCount} color="red" />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("search")}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm text-slate-800 outline-none focus:border-blue-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
          >
            <option value="all">{t("allCategories")}</option>
            {["pain", "antibiotics", "vitamins", "allergy", "other"].map((category) => (
              <option key={category} value={category}>{t(category)}</option>
            ))}
          </select>

          <select
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
          >
            <option value="all">{t("allStock")}</option>
            <option value="available">{t("available")}</option>
            <option value="low">{t("lowStock")}</option>
            <option value="out">{t("outOfStock")}</option>
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <div className="flex flex-col gap-2 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-700">
          <h2 className="font-semibold text-slate-800 dark:text-white">
            {t("medicine")} ({filteredMedicines.length})
          </h2>
          <button
            onClick={resetFilters}
            className="inline-flex items-center gap-2 self-start text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400"
          >
            <RotateCcw size={15} />
            {t("reset")}
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-900/60 dark:text-slate-400">
              <tr>
                {[t("medicine"), t("category"), t("batch"), t("expiry"), t("price"), t("quantity"), t("status"), t("actions")].map((heading) => (
                  <th key={heading} className="px-5 py-4 font-semibold">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {filteredMedicines.map((medicine) => {
                const status = getStockStatus(Number(medicine.quantity));
                const expiryStatus = getExpiryStatus(medicine.expiry);

                return (
                  <tr key={medicine.id} className="transition hover:bg-slate-50 dark:hover:bg-slate-700/30">
                    <td className="px-5 py-4">
                      <div className="font-semibold text-slate-800 dark:text-white">{medicine.name}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{medicine.strength}</div>
                    </td>
                    <td className="px-5 py-4 text-slate-600 dark:text-slate-300">{t(medicine.category)}</td>
                    <td className="px-5 py-4 font-mono text-xs text-slate-600 dark:text-slate-300">{medicine.batch}</td>
                    <td className="px-5 py-4">
                      <div className="text-slate-700 dark:text-slate-300">{medicine.expiry}</div>
                      {expiryStatus !== "normal" && (
                        <div className={`mt-1 text-xs ${expiryStatus === "expired" ? "text-red-600" : "text-amber-600"}`}>
                          {expiryStatus === "expired" ? t("expired") : t("expiring")}
                        </div>
                      )}
                    </td>
                    <td className="px-5 py-4 text-slate-700 dark:text-slate-300">₹{Number(medicine.price).toFixed(2)}</td>
                    <td className="px-5 py-4 font-semibold text-slate-800 dark:text-white">{medicine.quantity}</td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${stockStyle(status)}`}>
                        {stockLabel(status)}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openEditModal(medicine)}
                          title={t("editTitle")}
                          className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50 dark:hover:bg-blue-900/20"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => deleteMedicine(medicine.id)}
                          title={t("actions")}
                          className="rounded-lg p-2 text-red-600 transition hover:bg-red-50 dark:hover:bg-red-900/20"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredMedicines.length === 0 && (
                <tr>
                  <td colSpan="8" className="px-5 py-12 text-center text-slate-500 dark:text-slate-400">
                    {t("noMedicines")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-slate-500 dark:text-slate-400">{t("demo")}</p>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl dark:bg-slate-800">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-700">
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">
                {editingId !== null ? t("editTitle") : t("addTitle")}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField label={t("name")}>
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={fieldClass} placeholder="e.g. Paracetamol" />
                </FormField>
                <FormField label={t("strength")}>
                  <input required value={form.strength} onChange={(e) => setForm({ ...form, strength: e.target.value })} className={fieldClass} placeholder="e.g. 500 mg" />
                </FormField>
                <FormField label={t("category")}>
                  <select required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={fieldClass}>
                    <option value="">{t("selectCategory")}</option>
                    {["pain", "antibiotics", "vitamins", "allergy", "other"].map((category) => (
                      <option key={category} value={category}>{t(category)}</option>
                    ))}
                  </select>
                </FormField>
                <FormField label={t("batchNumber")}>
                  <input required value={form.batch} onChange={(e) => setForm({ ...form, batch: e.target.value })} className={fieldClass} placeholder="e.g. PCM2409" />
                </FormField>
                <FormField label={t("expiry")}>
                  <input required type="date" value={form.expiry} onChange={(e) => setForm({ ...form, expiry: e.target.value })} className={fieldClass} />
                </FormField>
                <FormField label={t("priceLabel")}>
                  <input required type="number" min="0" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className={fieldClass} />
                </FormField>
                <FormField label={t("quantityLabel")}>
                  <input required type="number" min="0" step="1" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} className={fieldClass} />
                </FormField>
              </div>

              {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400">{error}</p>}

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700">
                  {t("cancel")}
                </button>
                <button type="submit" className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">
                  {editingId !== null ? t("update") : t("save")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const fieldClass = "w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white";

function FormField({ label, children }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</span>
      {children}
    </label>
  );
}

function SummaryCard({ icon: Icon, label, value, color = "blue" }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
    green: "bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400",
    amber: "bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400",
    red: "bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-2 text-2xl font-bold text-slate-800 dark:text-white">{value}</p>
        </div>
        <div className={`rounded-xl p-3 ${colors[color]}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

export default Medicines;
