
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeftRight,
  Plus,
  Search,
  Package,
  Clock,
  CheckCircle,
  Truck,
  X,
  Eye,
  RotateCcw,
} from "lucide-react";
import useLanguage from "../../hooks/useLanguage";
import { createDeliveryDispatch } from "../../services/workflowHub";

const translations = {
  en: {
    title: "Medicine Transfers",
    subtitle: "Create and track medicine transfers between locations.",
    newTransfer: "New Transfer",
    total: "Total Transfers",
    pending: "Pending",
    inTransit: "In Transit",
    completed: "Completed",
    search: "Search medicine, transfer ID or destination...",
    allStatus: "All Status",
    requested: "Requested",
    transit: "In Transit",
    received: "Completed",
    cancelled: "Cancelled",
    transferId: "Transfer ID",
    medicine: "Medicine",
    quantity: "Quantity",
    from: "From Location",
    to: "To Location",
    date: "Transfer Date",
    status: "Status",
    actions: "Actions",
    createTitle: "Create Medicine Transfer",
    medicineName: "Medicine Name",
    selectMedicine: "Select Medicine",
    source: "Source Location",
    destination: "Destination Location",
    transferQuantity: "Transfer Quantity",
    notes: "Notes (Optional)",
    notesPlaceholder: "Add any additional information...",
    create: "Create Transfer",
    cancel: "Cancel",
    noTransfers: "No transfers found.",
    reset: "Reset Filters",
    required: "Please complete all required fields.",
    invalidQuantity: "Enter a valid quantity greater than zero.",
    sameLocation: "Source and destination must be different.",
    details: "Transfer Details",
    updateStatus: "Update Status",
    markTransit: "Mark In Transit",
    markReceived: "Mark Completed",
    cancelTransfer: "Cancel Transfer",
    close: "Close",
    demo: "Demo mode: Transfers are saved in this browser only.",
    location1: "Main Pharmacy",
    location2: "Community Health Centre",
    location3: "City Medical Store",
    location4: "Rural Health Centre",
    location5: "District Hospital",
  },
  hi: {
    title: "दवा स्थानांतरण",
    subtitle: "विभिन्न स्थानों के बीच दवा स्थानांतरण बनाएं और ट्रैक करें।",
    newTransfer: "नया स्थानांतरण",
    total: "कुल स्थानांतरण",
    pending: "लंबित",
    inTransit: "रास्ते में",
    completed: "पूर्ण",
    search: "दवा, आईडी या स्थान खोजें...",
    allStatus: "सभी स्थितियां",
    requested: "अनुरोधित",
    transit: "रास्ते में",
    received: "पूर्ण",
    cancelled: "रद्द",
    transferId: "स्थानांतरण आईडी",
    medicine: "दवा",
    quantity: "मात्रा",
    from: "प्रारंभिक स्थान",
    to: "गंतव्य स्थान",
    date: "तिथि",
    status: "स्थिति",
    actions: "कार्य",
    createTitle: "दवा स्थानांतरण बनाएं",
    medicineName: "दवा का नाम",
    selectMedicine: "दवा चुनें",
    source: "प्रारंभिक स्थान",
    destination: "गंतव्य स्थान",
    transferQuantity: "स्थानांतरण मात्रा",
    notes: "नोट्स (वैकल्पिक)",
    notesPlaceholder: "अतिरिक्त जानकारी लिखें...",
    create: "स्थानांतरण बनाएं",
    cancel: "रद्द करें",
    noTransfers: "कोई स्थानांतरण नहीं मिला।",
    reset: "फ़िल्टर रीसेट करें",
    required: "कृपया सभी आवश्यक जानकारी भरें।",
    invalidQuantity: "शून्य से अधिक सही मात्रा दर्ज करें।",
    sameLocation: "दोनों स्थान अलग होने चाहिए।",
    details: "स्थानांतरण विवरण",
    updateStatus: "स्थिति अपडेट करें",
    markTransit: "रास्ते में चिह्नित करें",
    markReceived: "पूर्ण चिह्नित करें",
    cancelTransfer: "स्थानांतरण रद्द करें",
    close: "बंद करें",
    demo: "डेमो मोड: स्थानांतरण केवल इसी ब्राउज़र में सेव होंगे।",
    location1: "मुख्य फार्मेसी",
    location2: "सामुदायिक स्वास्थ्य केंद्र",
    location3: "सिटी मेडिकल स्टोर",
    location4: "ग्रामीण स्वास्थ्य केंद्र",
    location5: "जिला अस्पताल",
  },
  ta: {
    title: "மருந்து பரிமாற்றங்கள்",
    subtitle: "இடங்களுக்கு இடையே மருந்து பரிமாற்றங்களை உருவாக்கி கண்காணிக்கவும்.",
    newTransfer: "புதிய பரிமாற்றம்",
    total: "மொத்த பரிமாற்றங்கள்",
    pending: "நிலுவையில்",
    inTransit: "பயணத்தில்",
    completed: "முடிந்தது",
    search: "மருந்து, ஐடி அல்லது இடத்தைத் தேடுங்கள்...",
    allStatus: "அனைத்து நிலைகள்",
    requested: "கோரப்பட்டது",
    transit: "பயணத்தில்",
    received: "முடிந்தது",
    cancelled: "ரத்து செய்யப்பட்டது",
    transferId: "பரிமாற்ற ஐடி",
    medicine: "மருந்து",
    quantity: "அளவு",
    from: "தொடக்க இடம்",
    to: "இலக்கு இடம்",
    date: "தேதி",
    status: "நிலை",
    actions: "செயல்கள்",
    createTitle: "மருந்து பரிமாற்றத்தை உருவாக்கு",
    medicineName: "மருந்தின் பெயர்",
    selectMedicine: "மருந்தைத் தேர்ந்தெடுக்கவும்",
    source: "தொடக்க இடம்",
    destination: "இலக்கு இடம்",
    transferQuantity: "பரிமாற்ற அளவு",
    notes: "குறிப்புகள் (விருப்பம்)",
    notesPlaceholder: "கூடுதல் தகவலைச் சேர்க்கவும்...",
    create: "பரிமாற்றத்தை உருவாக்கு",
    cancel: "ரத்து செய்",
    noTransfers: "பரிமாற்றங்கள் எதுவும் இல்லை.",
    reset: "வடிகட்டிகளை மீட்டமை",
    required: "தேவையான விவரங்களை நிரப்பவும்.",
    invalidQuantity: "பூஜ்ஜியத்தை விட அதிகமான அளவை உள்ளிடவும்.",
    sameLocation: "தொடக்க மற்றும் இலக்கு இடங்கள் வேறாக இருக்க வேண்டும்.",
    details: "பரிமாற்ற விவரங்கள்",
    updateStatus: "நிலையைப் புதுப்பி",
    markTransit: "பயணத்தில் எனக் குறி",
    markReceived: "முடிந்தது எனக் குறி",
    cancelTransfer: "பரிமாற்றத்தை ரத்து செய்",
    close: "மூடு",
    demo: "டெமோ: பரிமாற்றங்கள் இந்த உலாவியில் மட்டுமே சேமிக்கப்படும்.",
    location1: "முக்கிய மருந்தகம்",
    location2: "சமூக சுகாதார மையம்",
    location3: "நகர மருத்துவக் கடை",
    location4: "கிராம சுகாதார மையம்",
    location5: "மாவட்ட மருத்துவமனை",
  },
};

const locations = [
  { value: "main", key: "location1" },
  { value: "chc", key: "location2" },
  { value: "city", key: "location3" },
  { value: "rural", key: "location4" },
  { value: "district", key: "location5" },
];

const medicineOptions = [
  "Paracetamol 500 mg",
  "Amoxicillin 250 mg",
  "Vitamin C 500 mg",
  "Cetirizine 10 mg",
  "Ibuprofen 400 mg",
  "Azithromycin 500 mg",
  "Multivitamin",
  "ORS",
];

const initialTransfers = [
  {
    id: "TRF-1001",
    medicine: "Paracetamol 500 mg",
    quantity: 100,
    from: "main",
    to: "chc",
    date: "2026-11-20",
    status: "transit",
    notes: "Regular stock replenishment",
  },
  {
    id: "TRF-1002",
    medicine: "Amoxicillin 250 mg",
    quantity: 40,
    from: "main",
    to: "rural",
    date: "2026-11-21",
    status: "requested",
    notes: "Urgent requirement",
  },
  {
    id: "TRF-1003",
    medicine: "Vitamin C 500 mg",
    quantity: 60,
    from: "city",
    to: "main",
    date: "2026-11-18",
    status: "received",
    notes: "",
  },
  {
    id: "TRF-1004",
    medicine: "ORS",
    quantity: 25,
    from: "main",
    to: "district",
    date: "2026-11-22",
    status: "requested",
    notes: "",
  },
];

const emptyForm = {
  medicine: "",
  from: "main",
  to: "",
  quantity: "",
  notes: "",
};

function Transfers() {
  const { language } = useLanguage();
  const t = (key) => translations[language]?.[key] || translations.en[key] || key;

  const [transfers, setTransfers] = useState(() => {
    try {
      const saved = localStorage.getItem("medpulse_pharmacy_transfers");
      return saved ? JSON.parse(saved) : initialTransfers;
    } catch {
      return initialTransfers;
    }
  });

  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTransfer, setSelectedTransfer] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("medpulse_pharmacy_transfers", JSON.stringify(transfers));
  }, [transfers]);

  const counts = {
    total: transfers.length,
    requested: transfers.filter((item) => item.status === "requested").length,
    transit: transfers.filter((item) => item.status === "transit").length,
    received: transfers.filter((item) => item.status === "received").length,
  };

  const filteredTransfers = useMemo(() => {
    return transfers.filter((item) => {
      const searchText = search.toLowerCase();
      const matchesSearch =
        item.id.toLowerCase().includes(searchText) ||
        item.medicine.toLowerCase().includes(searchText) ||
        t(locations.find((location) => location.value === item.to)?.key || "")
          .toLowerCase()
          .includes(searchText);

      const matchesStatus =
        statusFilter === "all" || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [transfers, search, statusFilter, language]);

  const locationName = (value) => {
    const location = locations.find((item) => item.value === value);
    return location ? t(location.key) : value;
  };

  const statusLabel = (status) => {
    const labels = {
      requested: t("requested"),
      transit: t("transit"),
      received: t("received"),
      cancelled: t("cancelled"),
    };
    return labels[status] || status;
  };

  const statusClass = (status) => {
    const classes = {
      requested: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
      transit: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      received: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
      cancelled: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    };
    return classes[status] || "";
  };

  const createTransfer = (event) => {
    event.preventDefault();
    setError("");

    if (!form.medicine || !form.from || !form.to || form.quantity === "") {
      setError(t("required"));
      return;
    }

    if (form.from === form.to) {
      setError(t("sameLocation"));
      return;
    }

    const quantity = Number(form.quantity);

    if (!Number.isInteger(quantity) || quantity <= 0) {
      setError(t("invalidQuantity"));
      return;
    }

    const nextNumber = transfers.reduce((max, item) => {
      const number = Number(item.id.replace("TRF-", ""));
      return Number.isFinite(number) ? Math.max(max, number) : max;
    }, 1000) + 1;

    const newTransfer = {
      id: `TRF-${nextNumber}`,
      medicine: form.medicine,
      quantity,
      from: form.from,
      to: form.to,
      date: new Date().toISOString().slice(0, 10),
      status: "requested",
      notes: form.notes.trim(),
    };

    setTransfers((current) => [newTransfer, ...current]);
    setForm(emptyForm);
    setModalOpen(false);
  };

  const updateTransferStatus = (id, status) => {
    const target = transfers.find((item) => item.id === id);
    if (target && status === "transit") {
      createDeliveryDispatch({
        orderRef: target.id,
        medicineSummary: `${target.medicine} (${target.quantity} units)`,
        pickupName: locationName(target.from),
        pickupAddress: "Pharmacy Dispatch Desk",
        dropoffName: locationName(target.to),
        dropoffAddress: "Receiving Facility",
        priority: "NORMAL",
      });
    }
    setTransfers((current) =>
      current.map((item) => item.id === id ? { ...item, status } : item)
    );
    setSelectedTransfer((current) =>
      current?.id === id ? { ...current, status } : current
    );
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("all");
  };

  const summaryCards = [
    { label: t("total"), value: counts.total, icon: Package, color: "blue" },
    { label: t("pending"), value: counts.requested, icon: Clock, color: "amber" },
    { label: t("inTransit"), value: counts.transit, icon: Truck, color: "purple" },
    { label: t("completed"), value: counts.received, icon: CheckCircle, color: "green" },
  ];

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">{t("title")}</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t("subtitle")}</p>
        </div>

        <button
          onClick={() => {
            setForm(emptyForm);
            setError("");
            setModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <Plus size={18} />
          {t("newTransfer")}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map(({ label, value, icon: Icon, color }) => (
          <SummaryCard key={label} label={label} value={value} icon={Icon} color={color} />
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t("search")}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-blue-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
          >
            <option value="all">{t("allStatus")}</option>
            <option value="requested">{t("requested")}</option>
            <option value="transit">{t("transit")}</option>
            <option value="received">{t("received")}</option>
            <option value="cancelled">{t("cancelled")}</option>
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <div className="flex flex-col gap-2 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-700">
          <h2 className="font-semibold text-slate-800 dark:text-white">
            {t("title")} ({filteredTransfers.length})
          </h2>
          <button onClick={resetFilters} className="inline-flex items-center gap-2 self-start text-sm font-medium text-blue-600 dark:text-blue-400">
            <RotateCcw size={15} />
            {t("reset")}
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-900/60 dark:text-slate-400">
              <tr>
                {[t("transferId"), t("medicine"), t("quantity"), t("from"), t("to"), t("date"), t("status"), t("actions")].map((heading) => (
                  <th key={heading} className="px-5 py-4 font-semibold">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {filteredTransfers.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30">
                  <td className="px-5 py-4 font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">{item.id}</td>
                  <td className="px-5 py-4 font-medium text-slate-800 dark:text-white">{item.medicine}</td>
                  <td className="px-5 py-4 text-slate-700 dark:text-slate-300">{item.quantity}</td>
                  <td className="px-5 py-4 text-slate-600 dark:text-slate-300">{locationName(item.from)}</td>
                  <td className="px-5 py-4 text-slate-600 dark:text-slate-300">{locationName(item.to)}</td>
                  <td className="px-5 py-4 text-slate-600 dark:text-slate-300">{item.date}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusClass(item.status)}`}>
                      {statusLabel(item.status)}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <button
                      onClick={() => setSelectedTransfer(item)}
                      title={t("details")}
                      className="rounded-lg p-2 text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20"
                    >
                      <Eye size={17} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredTransfers.length === 0 && (
                <tr>
                  <td colSpan="8" className="px-5 py-12 text-center text-slate-500 dark:text-slate-400">
                    {t("noTransfers")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-slate-500 dark:text-slate-400">{t("demo")}</p>

      {modalOpen && (
        <Modal title={t("createTitle")} onClose={() => setModalOpen(false)}>
          <form onSubmit={createTransfer} className="space-y-4">
            <Field label={t("medicineName")}>
              <select required value={form.medicine} onChange={(e) => setForm({ ...form, medicine: e.target.value })} className={fieldClass}>
                <option value="">{t("selectMedicine")}</option>
                {medicineOptions.map((medicine) => <option key={medicine} value={medicine}>{medicine}</option>)}
              </select>
            </Field>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label={t("source")}>
                <select required value={form.from} onChange={(e) => setForm({ ...form, from: e.target.value })} className={fieldClass}>
                  {locations.map((location) => <option key={location.value} value={location.value}>{t(location.key)}</option>)}
                </select>
              </Field>
              <Field label={t("destination")}>
                <select required value={form.to} onChange={(e) => setForm({ ...form, to: e.target.value })} className={fieldClass}>
                  <option value="">{t("destination")}</option>
                  {locations.map((location) => <option key={location.value} value={location.value}>{t(location.key)}</option>)}
                </select>
              </Field>
            </div>

            <Field label={t("transferQuantity")}>
              <input required type="number" min="1" step="1" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} className={fieldClass} placeholder="Enter quantity" />
            </Field>

            <Field label={t("notes")}>
              <textarea rows="3" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className={fieldClass} placeholder={t("notesPlaceholder")} />
            </Field>

            {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400">{error}</p>}

            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:border-slate-600 dark:text-slate-200">
                {t("cancel")}
              </button>
              <button type="submit" className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">
                {t("create")}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {selectedTransfer && (
        <Modal title={`${t("details")} — ${selectedTransfer.id}`} onClose={() => setSelectedTransfer(null)}>
          <div className="space-y-4">
            <Detail label={t("medicine")} value={selectedTransfer.medicine} />
            <Detail label={t("quantity")} value={selectedTransfer.quantity} />
            <Detail label={t("from")} value={locationName(selectedTransfer.from)} />
            <Detail label={t("to")} value={locationName(selectedTransfer.to)} />
            <Detail label={t("date")} value={selectedTransfer.date} />
            <Detail label={t("status")} value={statusLabel(selectedTransfer.status)} />
            <Detail label={t("notes")} value={selectedTransfer.notes || "—"} />

            {selectedTransfer.status === "requested" && (
              <button
                onClick={() => updateTransferStatus(selectedTransfer.id, "transit")}
                className="w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Truck size={16} className="mr-2 inline" />
                {t("markTransit")}
              </button>
            )}

            {selectedTransfer.status === "transit" && (
              <button
                onClick={() => updateTransferStatus(selectedTransfer.id, "received")}
                className="w-full rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
              >
                <CheckCircle size={16} className="mr-2 inline" />
                {t("markReceived")}
              </button>
            )}

            {["requested", "transit"].includes(selectedTransfer.status) && (
              <button
                onClick={() => updateTransferStatus(selectedTransfer.id, "cancelled")}
                className="w-full rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 dark:border-red-900/50 dark:hover:bg-red-900/20"
              >
                {t("cancelTransfer")}
              </button>
            )}

            <button onClick={() => setSelectedTransfer(null)} className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:border-slate-600 dark:text-slate-200">
              {t("close")}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

const fieldClass = "w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white";

function Field({ label, children }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</span>
      {children}
    </label>
  );
}

function Detail({ label, value }) {
  return (
    <div className="flex flex-col gap-1 border-b border-slate-100 pb-3 dark:border-slate-700 sm:flex-row sm:justify-between">
      <span className="text-sm text-slate-500 dark:text-slate-400">{label}</span>
      <span className="text-sm font-medium text-slate-800 dark:text-white">{value}</span>
    </div>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-5 shadow-xl dark:bg-slate-800">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">{title}</h2>
          <button onClick={onClose} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700">
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function SummaryCard({ label, value, icon: Icon, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
    amber: "bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400",
    purple: "bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400",
    green: "bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400",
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

export default Transfers;
