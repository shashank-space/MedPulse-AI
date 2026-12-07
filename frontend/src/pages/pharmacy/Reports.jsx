
import { useMemo, useState } from "react";
import {
  BarChart3,
  Package,
  AlertTriangle,
  CheckCircle,
  Clock,
  Truck,
  CalendarDays,
  Printer,
  TrendingUp,
  Pill,
} from "lucide-react";
import useLanguage from "../../hooks/useLanguage";

const translations = {
  en: {
    title: "Pharmacy Reports",
    subtitle: "Monitor inventory, expiry dates and medicine transfers.",
    totalMedicines: "Total Medicines",
    totalUnits: "Total Stock Units",
    lowStock: "Low Stock",
    outOfStock: "Out of Stock",
    inventoryOverview: "Inventory Overview",
    categoryDistribution: "Medicine Categories",
    stockStatus: "Stock Status",
    expiryReport: "Medicine Expiry Report",
    transferReport: "Transfer Report",
    recentTransfers: "Recent Transfers",
    medicine: "Medicine",
    category: "Category",
    quantity: "Quantity",
    expiry: "Expiry Date",
    batch: "Batch Number",
    status: "Status",
    transferId: "Transfer ID",
    destination: "Destination",
    date: "Date",
    allTime: "All Time",
    last7: "Last 7 Days",
    last30: "Last 30 Days",
    last90: "Last 90 Days",
    requested: "Requested",
    transit: "In Transit",
    completed: "Completed",
    cancelled: "Cancelled",
    available: "Available",
    low: "Low Stock",
    out: "Out of Stock",
    expired: "Expired",
    expiring: "Expiring Soon",
    normal: "Normal",
    pain: "Pain Relief",
    antibiotics: "Antibiotics",
    vitamins: "Vitamins",
    allergy: "Allergy",
    other: "Other",
    noExpiry: "No expiry records found.",
    noTransfers: "No transfers found for this period.",
    print: "Print Report",
    units: "units",
    transfers: "transfers",
    totalTransfers: "Total Transfers",
    completionRate: "Completion Rate",
    stockHealth: "Stock Health",
    expiryAttention: "Expiry Attention",
    noData: "No data available",
    demo: "Demo report: Information is calculated from the data stored in this browser.",
  },
  hi: {
    title: "फार्मेसी रिपोर्ट",
    subtitle: "स्टॉक, समाप्ति तिथि और स्थानांतरण की निगरानी करें।",
    totalMedicines: "कुल दवाएं",
    totalUnits: "कुल स्टॉक यूनिट",
    lowStock: "कम स्टॉक",
    outOfStock: "स्टॉक समाप्त",
    inventoryOverview: "इन्वेंटरी विवरण",
    categoryDistribution: "दवा श्रेणियां",
    stockStatus: "स्टॉक स्थिति",
    expiryReport: "दवा समाप्ति रिपोर्ट",
    transferReport: "स्थानांतरण रिपोर्ट",
    recentTransfers: "हाल के स्थानांतरण",
    medicine: "दवा",
    category: "श्रेणी",
    quantity: "मात्रा",
    expiry: "समाप्ति तिथि",
    batch: "बैच नंबर",
    status: "स्थिति",
    transferId: "स्थानांतरण आईडी",
    destination: "गंतव्य",
    date: "तिथि",
    allTime: "सभी समय",
    last7: "पिछले 7 दिन",
    last30: "पिछले 30 दिन",
    last90: "पिछले 90 दिन",
    requested: "अनुरोधित",
    transit: "रास्ते में",
    completed: "पूर्ण",
    cancelled: "रद्द",
    available: "उपलब्ध",
    low: "कम स्टॉक",
    out: "स्टॉक समाप्त",
    expired: "समाप्त",
    expiring: "जल्द समाप्त",
    normal: "सामान्य",
    pain: "दर्द निवारक",
    antibiotics: "एंटीबायोटिक्स",
    vitamins: "विटामिन",
    allergy: "एलर्जी",
    other: "अन्य",
    noExpiry: "कोई समाप्ति रिकॉर्ड नहीं मिला।",
    noTransfers: "इस अवधि में कोई स्थानांतरण नहीं मिला।",
    print: "रिपोर्ट प्रिंट करें",
    units: "यूनिट",
    transfers: "स्थानांतरण",
    totalTransfers: "कुल स्थानांतरण",
    completionRate: "पूर्णता दर",
    stockHealth: "स्टॉक स्थिति",
    expiryAttention: "समाप्ति पर ध्यान दें",
    noData: "कोई डेटा उपलब्ध नहीं",
    demo: "डेमो रिपोर्ट: जानकारी इसी ब्राउज़र में सेव डेटा से ली गई है।",
  },
  ta: {
    title: "மருந்தக அறிக்கைகள்",
    subtitle: "இருப்பு, காலாவதி மற்றும் மருந்து பரிமாற்றங்களைக் கண்காணிக்கவும்.",
    totalMedicines: "மொத்த மருந்துகள்",
    totalUnits: "மொத்த இருப்பு அலகுகள்",
    lowStock: "குறைந்த இருப்பு",
    outOfStock: "இருப்பு இல்லை",
    inventoryOverview: "இருப்பு விவரம்",
    categoryDistribution: "மருந்து வகைகள்",
    stockStatus: "இருப்பு நிலை",
    expiryReport: "காலாவதி அறிக்கை",
    transferReport: "பரிமாற்ற அறிக்கை",
    recentTransfers: "சமீபத்திய பரிமாற்றங்கள்",
    medicine: "மருந்து",
    category: "வகை",
    quantity: "அளவு",
    expiry: "காலாவதி தேதி",
    batch: "தொகுதி எண்",
    status: "நிலை",
    transferId: "பரிமாற்ற ஐடி",
    destination: "இலக்கு",
    date: "தேதி",
    allTime: "எல்லா நேரமும்",
    last7: "கடந்த 7 நாட்கள்",
    last30: "கடந்த 30 நாட்கள்",
    last90: "கடந்த 90 நாட்கள்",
    requested: "கோரப்பட்டது",
    transit: "பயணத்தில்",
    completed: "முடிந்தது",
    cancelled: "ரத்து செய்யப்பட்டது",
    available: "கிடைக்கிறது",
    low: "குறைந்த இருப்பு",
    out: "இருப்பு இல்லை",
    expired: "காலாவதியானது",
    expiring: "விரைவில் காலாவதியாகும்",
    normal: "சாதாரணம்",
    pain: "வலி நிவாரணி",
    antibiotics: "ஆண்டிபயாடிக்",
    vitamins: "வைட்டமின்கள்",
    allergy: "ஒவ்வாமை",
    other: "மற்றவை",
    noExpiry: "காலாவதி பதிவுகள் இல்லை.",
    noTransfers: "இந்த காலகட்டத்தில் பரிமாற்றங்கள் இல்லை.",
    print: "அறிக்கையை அச்சிடு",
    units: "அலகுகள்",
    transfers: "பரிமாற்றங்கள்",
    totalTransfers: "மொத்த பரிமாற்றங்கள்",
    completionRate: "நிறைவு விகிதம்",
    stockHealth: "இருப்பு நிலை",
    expiryAttention: "காலாவதியில் கவனம்",
    noData: "தரவு இல்லை",
    demo: "டெமோ அறிக்கை: இந்த உலாவியில் சேமிக்கப்பட்ட தரவிலிருந்து தகவல் கணக்கிடப்படுகிறது.",
  },
};

const categories = ["pain", "antibiotics", "vitamins", "allergy", "other"];

const categoryColors = {
  pain: "bg-blue-500",
  antibiotics: "bg-purple-500",
  vitamins: "bg-green-500",
  allergy: "bg-amber-500",
  other: "bg-slate-500",
};

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function getStockStatus(quantity) {
  if (Number(quantity) === 0) return "out";
  if (Number(quantity) <= 15) return "low";
  return "available";
}

function getExpiryStatus(expiry) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expiryDate = new Date(`${expiry}T00:00:00`);
  const days = Math.ceil((expiryDate - today) / 86400000);

  if (days < 0) return "expired";
  if (days <= 90) return "expiring";
  return "normal";
}

function getDateLimit(period) {
  if (period === "all") return null;

  const days = Number(period);
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(0, 0, 0, 0);
  return date;
}

function Reports() {
  const { language } = useLanguage();
  const t = (key) => translations[language]?.[key] || translations.en[key] || key;

  const medicines = readStorage("medpulse_pharmacy_medicines", [
    { id: 1, name: "Paracetamol", strength: "500 mg", category: "pain", batch: "PCM2401", expiry: "2027-08-15", price: 25, quantity: 120 },
    { id: 2, name: "Amoxicillin", strength: "250 mg", category: "antibiotics", batch: "AMX2402", expiry: "2027-05-20", price: 85, quantity: 8 },
    { id: 3, name: "Vitamin C", strength: "500 mg", category: "vitamins", batch: "VTC2403", expiry: "2027-11-10", price: 60, quantity: 75 },
    { id: 4, name: "Cetirizine", strength: "10 mg", category: "allergy", batch: "CTZ2404", expiry: "2027-03-12", price: 18, quantity: 0 },
  ]);

  const transfers = readStorage("medpulse_pharmacy_transfers", []);
  const [period, setPeriod] = useState("all");

  const totalUnits = medicines.reduce(
    (total, medicine) => total + Number(medicine.quantity || 0),
    0
  );

  const availableCount = medicines.filter(
    (medicine) => getStockStatus(medicine.quantity) === "available"
  ).length;

  const lowCount = medicines.filter(
    (medicine) => getStockStatus(medicine.quantity) === "low"
  ).length;

  const outCount = medicines.filter(
    (medicine) => getStockStatus(medicine.quantity) === "out"
  ).length;

  const categoryData = categories.map((category) => ({
    category,
    count: medicines.filter((medicine) => medicine.category === category).length,
  }));

  const maxCategory = Math.max(1, ...categoryData.map((item) => item.count));

  const expiryMedicines = medicines
    .filter((medicine) => getExpiryStatus(medicine.expiry) !== "normal")
    .sort((a, b) => a.expiry.localeCompare(b.expiry));

  const dateLimit = getDateLimit(period);

  const filteredTransfers = useMemo(() => {
    if (!dateLimit) return transfers;

    return transfers.filter((transfer) => {
      const transferDate = new Date(`${transfer.date}T00:00:00`);
      return transferDate >= dateLimit;
    });
  }, [transfers, period]);

  const transferCounts = {
    requested: filteredTransfers.filter((item) => item.status === "requested").length,
    transit: filteredTransfers.filter((item) => item.status === "transit").length,
    received: filteredTransfers.filter((item) => item.status === "received").length,
    cancelled: filteredTransfers.filter((item) => item.status === "cancelled").length,
  };

  const completedRate = filteredTransfers.length
    ? Math.round((transferCounts.received / filteredTransfers.length) * 100)
    : 0;

  const stockCards = [
    { label: t("totalMedicines"), value: medicines.length, icon: Pill, color: "blue" },
    { label: t("totalUnits"), value: totalUnits.toLocaleString(), icon: Package, color: "purple" },
    { label: t("lowStock"), value: lowCount, icon: AlertTriangle, color: "amber" },
    { label: t("outOfStock"), value: outCount, icon: Clock, color: "red" },
  ];

  const statusData = [
    { label: t("available"), value: availableCount, color: "bg-green-500" },
    { label: t("low"), value: lowCount, color: "bg-amber-500" },
    { label: t("out"), value: outCount, color: "bg-red-500" },
  ];

  const expiryLabel = (status) => {
    if (status === "expired") return t("expired");
    if (status === "expiring") return t("expiring");
    return t("normal");
  };

  const expiryClass = (status) => {
    if (status === "expired") return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";
    if (status === "expiring") return "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400";
    return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400";
  };

  const transferStatusLabel = (status) => {
    const labels = {
      requested: t("requested"),
      transit: t("transit"),
      received: t("completed"),
      cancelled: t("cancelled"),
    };
    return labels[status] || status;
  };

  const transferStatusClass = (status) => {
    const styles = {
      requested: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
      transit: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      received: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
      cancelled: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    };
    return styles[status] || "";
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
          onClick={() => window.print()}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 print:hidden"
        >
          <Printer size={18} />
          {t("print")}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stockCards.map(({ label, value, icon: Icon, color }) => (
          <SummaryCard key={label} label={label} value={value} icon={Icon} color={color} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
              <BarChart3 size={21} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-800 dark:text-white">{t("categoryDistribution")}</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t("inventoryOverview")}</p>
            </div>
          </div>

          <div className="space-y-5">
            {categoryData.map((item) => (
              <div key={item.category}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-slate-700 dark:text-slate-300">{t(item.category)}</span>
                  <span className="text-slate-500 dark:text-slate-400">{item.count}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                  <div
                    className={`h-full rounded-full transition-all ${categoryColors[item.category]}`}
                    style={{ width: `${(item.count / maxCategory) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-2.5 text-green-600 dark:bg-green-900/20 dark:text-green-400">
              <TrendingUp size={21} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-800 dark:text-white">{t("stockStatus")}</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t("stockHealth")}</p>
            </div>
          </div>

          <div className="mb-6 flex h-5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
            {statusData.map((item) => {
              const percentage = medicines.length
                ? (item.value / medicines.length) * 100
                : 0;

              return (
                <div
                  key={item.label}
                  className={item.color}
                  style={{ width: `${percentage}%` }}
                  title={`${item.label}: ${item.value}`}
                />
              );
            })}
          </div>

          <div className="space-y-4">
            {statusData.map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`h-3 w-3 rounded-full ${item.color}`} />
                  <span className="text-sm text-slate-600 dark:text-slate-300">{item.label}</span>
                </div>
                <span className="font-semibold text-slate-800 dark:text-white">{item.value}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl bg-slate-50 p-4 dark:bg-slate-900/50">
            <p className="text-sm text-slate-500 dark:text-slate-400">{t("stockHealth")}</p>
            <p className="mt-1 text-2xl font-bold text-slate-800 dark:text-white">
              {medicines.length ? Math.round((availableCount / medicines.length) * 100) : 0}%
            </p>
          </div>
        </section>
      </div>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-700">
          <div className="rounded-xl bg-amber-50 p-2.5 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400">
            <CalendarDays size={20} />
          </div>
          <div>
            <h2 className="font-semibold text-slate-800 dark:text-white">{t("expiryReport")}</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">{t("expiryAttention")}</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-900/60 dark:text-slate-400">
              <tr>
                {[t("medicine"), t("batch"), t("expiry"), t("quantity"), t("status")].map((heading) => (
                  <th key={heading} className="px-5 py-4 font-semibold">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {expiryMedicines.map((medicine) => {
                const status = getExpiryStatus(medicine.expiry);

                return (
                  <tr key={medicine.id}>
                    <td className="px-5 py-4 font-medium text-slate-800 dark:text-white">{medicine.name}</td>
                    <td className="px-5 py-4 font-mono text-xs text-slate-500 dark:text-slate-400">{medicine.batch}</td>
                    <td className="px-5 py-4 text-slate-600 dark:text-slate-300">{medicine.expiry}</td>
                    <td className="px-5 py-4 text-slate-600 dark:text-slate-300">{medicine.quantity}</td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${expiryClass(status)}`}>
                        {expiryLabel(status)}
                      </span>
                    </td>
                  </tr>
                );
              })}

              {expiryMedicines.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-5 py-10 text-center text-slate-500 dark:text-slate-400">
                    {t("noExpiry")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-purple-50 p-2.5 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400">
              <Truck size={20} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-800 dark:text-white">{t("transferReport")}</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t("recentTransfers")}</p>
            </div>
          </div>

          <select
            value={period}
            onChange={(event) => setPeriod(event.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white print:hidden"
          >
            <option value="all">{t("allTime")}</option>
            <option value="7">{t("last7")}</option>
            <option value="30">{t("last30")}</option>
            <option value="90">{t("last90")}</option>
          </select>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <TransferCard label={t("totalTransfers")} value={filteredTransfers.length} icon={Package} />
          <TransferCard label={t("requested")} value={transferCounts.requested} icon={Clock} />
          <TransferCard label={t("inTransit")} value={transferCounts.transit} icon={Truck} />
          <TransferCard label={t("completionRate")} value={`${completedRate}%`} icon={CheckCircle} />
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <div className="border-b border-slate-200 px-5 py-4 dark:border-slate-700">
            <h3 className="font-semibold text-slate-800 dark:text-white">{t("recentTransfers")}</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-900/60 dark:text-slate-400">
                <tr>
                  {[t("transferId"), t("medicine"), t("quantity"), t("date"), t("status")].map((heading) => (
                    <th key={heading} className="px-5 py-4 font-semibold">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {filteredTransfers
                  .slice()
                  .sort((a, b) => b.date.localeCompare(a.date))
                  .map((transfer) => (
                    <tr key={transfer.id}>
                      <td className="px-5 py-4 font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">{transfer.id}</td>
                      <td className="px-5 py-4 font-medium text-slate-800 dark:text-white">{transfer.medicine}</td>
                      <td className="px-5 py-4 text-slate-600 dark:text-slate-300">{transfer.quantity}</td>
                      <td className="px-5 py-4 text-slate-600 dark:text-slate-300">{transfer.date}</td>
                      <td className="px-5 py-4">
                        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${transferStatusClass(transfer.status)}`}>
                          {transferStatusLabel(transfer.status)}
                        </span>
                      </td>
                    </tr>
                  ))}

                {filteredTransfers.length === 0 && (
                  <tr>
                    <td colSpan="5" className="px-5 py-10 text-center text-slate-500 dark:text-slate-400">
                      {t("noTransfers")}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <p className="text-xs text-slate-500 dark:text-slate-400">{t("demo")}</p>
    </div>
  );
}

function SummaryCard({ label, value, icon: Icon, color }) {
  const styles = {
    blue: "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
    purple: "bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400",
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
        <div className={`rounded-xl p-3 ${styles[color]}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

function TransferCard({ label, value, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-2 text-2xl font-bold text-slate-800 dark:text-white">{value}</p>
        </div>
        <div className="rounded-xl bg-blue-50 p-3 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

export default Reports;
