
import {
  Activity,
  AlertTriangle,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  ClipboardList,
  Package,
  Pill,
  Plus,
  ShoppingCart,
  TrendingUp,
  Truck,
} from "lucide-react";
import { Link } from "react-router-dom";
import useLanguage from "../../hooks/useLanguage";

const translations = {
  en: {
    portal: "Pharmacy Portal",
    welcome: "Welcome back",
    description: "Here's an overview of your pharmacy operations.",
    totalMedicines: "Total Medicines",
    availableStock: "Available Stock",
    lowStock: "Low Stock Items",
    outOfStock: "Out of Stock",
    registered: "Medicines registered",
    units: "Total units available",
    attention: "Need restocking",
    unavailable: "Currently unavailable",
    overview: "Inventory Overview",
    overviewDesc: "Stock distribution by category",
    pain: "Pain Relief",
    antibiotics: "Antibiotics",
    vitamins: "Vitamins",
    other: "Other Medicines",
    quickActions: "Quick Actions",
    quickDesc: "Manage your pharmacy efficiently",
    addMedicine: "Add Medicine",
    addMedicineDesc: "Add a new medicine to inventory",
    manageInventory: "Manage Inventory",
    manageInventoryDesc: "View and update medicine stock",
    transfers: "Medicine Transfers",
    transfersDesc: "Manage incoming and outgoing stock",
    reports: "View Reports",
    reportsDesc: "Check pharmacy performance",
    recentOrders: "Recent Orders",
    recentOrdersDesc: "Latest medicine orders",
    order: "Order ID",
    customer: "Customer",
    date: "Date",
    amount: "Amount",
    status: "Status",
    completed: "Completed",
    processing: "Processing",
    pending: "Pending",
    stockAlerts: "Stock Alerts",
    stockAlertsDesc: "Medicines that need attention",
    remaining: "remaining",
    viewInventory: "View Inventory",
    viewAllOrders: "View All Orders",
    demo: "This dashboard currently displays sample data for frontend demonstration.",
    increase: "from last month",
    decrease: "from last month",
  },
  hi: {
    portal: "फार्मेसी पोर्टल",
    welcome: "वापसी पर स्वागत है",
    description: "यहाँ आपकी फार्मेसी की गतिविधियों का विवरण है।",
    totalMedicines: "कुल दवाइयाँ",
    availableStock: "उपलब्ध स्टॉक",
    lowStock: "कम स्टॉक वाली दवाइयाँ",
    outOfStock: "स्टॉक समाप्त",
    registered: "पंजीकृत दवाइयाँ",
    units: "कुल उपलब्ध यूनिट",
    attention: "रीस्टॉक आवश्यक",
    unavailable: "वर्तमान में अनुपलब्ध",
    overview: "इन्वेंटरी विवरण",
    overviewDesc: "श्रेणी के अनुसार स्टॉक",
    pain: "दर्द निवारक",
    antibiotics: "एंटीबायोटिक्स",
    vitamins: "विटामिन",
    other: "अन्य दवाइयाँ",
    quickActions: "त्वरित कार्य",
    quickDesc: "अपनी फार्मेसी को आसानी से प्रबंधित करें",
    addMedicine: "दवा जोड़ें",
    addMedicineDesc: "इन्वेंटरी में नई दवा जोड़ें",
    manageInventory: "इन्वेंटरी प्रबंधित करें",
    manageInventoryDesc: "दवाइयों का स्टॉक देखें और अपडेट करें",
    transfers: "दवा ट्रांसफर",
    transfersDesc: "आने और जाने वाले स्टॉक को प्रबंधित करें",
    reports: "रिपोर्ट देखें",
    reportsDesc: "फार्मेसी का प्रदर्शन देखें",
    recentOrders: "हाल के ऑर्डर",
    recentOrdersDesc: "नवीनतम दवा ऑर्डर",
    order: "ऑर्डर आईडी",
    customer: "ग्राहक",
    date: "तारीख",
    amount: "राशि",
    status: "स्थिति",
    completed: "पूरा हुआ",
    processing: "प्रक्रिया में",
    pending: "लंबित",
    stockAlerts: "स्टॉक अलर्ट",
    stockAlertsDesc: "ध्यान देने वाली दवाइयाँ",
    remaining: "शेष",
    viewInventory: "इन्वेंटरी देखें",
    viewAllOrders: "सभी ऑर्डर देखें",
    demo: "यह डैशबोर्ड अभी फ्रंटएंड प्रदर्शन के लिए नमूना डेटा दिखाता है।",
    increase: "पिछले महीने से",
    decrease: "पिछले महीने से",
  },
  ta: {
    portal: "மருந்தக போர்டல்",
    welcome: "மீண்டும் வரவேற்கிறோம்",
    description: "உங்கள் மருந்தக செயல்பாடுகளின் மேலோட்டம்.",
    totalMedicines: "மொத்த மருந்துகள்",
    availableStock: "கிடைக்கும் இருப்பு",
    lowStock: "குறைந்த இருப்பு",
    outOfStock: "இருப்பு இல்லை",
    registered: "பதிவு செய்யப்பட்ட மருந்துகள்",
    units: "மொத்த கிடைக்கும் அலகுகள்",
    attention: "மீண்டும் இருப்பு தேவை",
    unavailable: "தற்போது கிடைக்கவில்லை",
    overview: "இருப்பு விவரம்",
    overviewDesc: "வகை வாரியான இருப்பு",
    pain: "வலி நிவாரணிகள்",
    antibiotics: "நுண்ணுயிர் எதிர்ப்பிகள்",
    vitamins: "வைட்டமின்கள்",
    other: "மற்ற மருந்துகள்",
    quickActions: "விரைவு செயல்கள்",
    quickDesc: "உங்கள் மருந்தகத்தை நிர்வகிக்கவும்",
    addMedicine: "மருந்தைச் சேர்க்கவும்",
    addMedicineDesc: "புதிய மருந்தை இருப்பில் சேர்க்கவும்",
    manageInventory: "இருப்பை நிர்வகிக்கவும்",
    manageInventoryDesc: "மருந்து இருப்பைப் பார்க்கவும் புதுப்பிக்கவும்",
    transfers: "மருந்து பரிமாற்றங்கள்",
    transfersDesc: "வரவு மற்றும் செலவு இருப்பை நிர்வகிக்கவும்",
    reports: "அறிக்கைகள்",
    reportsDesc: "மருந்தக செயல்திறனைப் பார்க்கவும்",
    recentOrders: "சமீபத்திய ஆர்டர்கள்",
    recentOrdersDesc: "சமீபத்திய மருந்து ஆர்டர்கள்",
    order: "ஆர்டர் எண்",
    customer: "வாடிக்கையாளர்",
    date: "தேதி",
    amount: "தொகை",
    status: "நிலை",
    completed: "முடிந்தது",
    processing: "செயலாக்கத்தில்",
    pending: "நிலுவையில்",
    stockAlerts: "இருப்பு எச்சரிக்கைகள்",
    stockAlertsDesc: "கவனம் தேவைப்படும் மருந்துகள்",
    remaining: "மீதமுள்ளது",
    viewInventory: "இருப்பைப் பார்க்கவும்",
    viewAllOrders: "அனைத்து ஆர்டர்களையும் பார்க்கவும்",
    demo: "இந்த டாஷ்போர்டு தற்போது மாதிரி தரவுகளைக் காட்டுகிறது.",
    increase: "கடந்த மாதத்திலிருந்து",
    decrease: "கடந்த மாதத்திலிருந்து",
  },
};

const stats = [
  {
    key: "totalMedicines",
    value: "248",
    note: "+12%",
    trend: "up",
    icon: Pill,
    color: "blue",
  },
  {
    key: "availableStock",
    value: "3,840",
    note: "+8%",
    trend: "up",
    icon: Boxes,
    color: "green",
  },
  {
    key: "lowStock",
    value: "18",
    note: "Needs attention",
    trend: "down",
    icon: AlertTriangle,
    color: "orange",
  },
  {
    key: "outOfStock",
    value: "06",
    note: "Restock required",
    trend: "down",
    icon: Package,
    color: "red",
  },
];

const inventory = [
  { key: "pain", percent: 75, color: "bg-blue-500" },
  { key: "antibiotics", percent: 60, color: "bg-green-500" },
  { key: "vitamins", percent: 85, color: "bg-purple-500" },
  { key: "other", percent: 45, color: "bg-orange-500" },
];

const orders = [
  {
    id: "#ORD-1024",
    customer: "Rahul Sharma",
    date: "24 Nov 2026",
    amount: "₹1,250",
    status: "completed",
  },
  {
    id: "#ORD-1023",
    customer: "Priya Verma",
    date: "24 Nov 2026",
    amount: "₹850",
    status: "processing",
  },
  {
    id: "#ORD-1022",
    customer: "Amit Kumar",
    date: "23 Nov 2026",
    amount: "₹2,100",
    status: "pending",
  },
  {
    id: "#ORD-1021",
    customer: "Neha Singh",
    date: "23 Nov 2026",
    amount: "₹560",
    status: "completed",
  },
];

const stockAlerts = [
  { name: "Paracetamol 500mg", stock: 8, color: "text-red-600" },
  { name: "Amoxicillin 250mg", stock: 12, color: "text-orange-600" },
  { name: "Vitamin C 500mg", stock: 5, color: "text-red-600" },
  { name: "Cetirizine 10mg", stock: 15, color: "text-orange-600" },
];

const quickActions = [
  {
    key: "addMedicine",
    desc: "addMedicineDesc",
    icon: Plus,
    link: "/pharmacy/medicines",
  },
  {
    key: "manageInventory",
    desc: "manageInventoryDesc",
    icon: Package,
    link: "/pharmacy/inventory",
  },
  {
    key: "transfers",
    desc: "transfersDesc",
    icon: Truck,
    link: "/pharmacy/transfers",
  },
  {
    key: "reports",
    desc: "reportsDesc",
    icon: ClipboardList,
    link: "/pharmacy/reports",
  },
];

const statColors = {
  blue: "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300",
  green: "bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-300",
  orange: "bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-300",
  red: "bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-300",
};

function getLoggedInUser() {
  try {
    const session = JSON.parse(
      localStorage.getItem("medpulse_demo_session") || "null"
    );

    if (session?.user) return session.user;

    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
}

function Dashboard() {
  const { language } = useLanguage();
  const t = (key) => translations[language]?.[key] || translations.en[key] || key;

  const user = getLoggedInUser();
  const userName = user?.name || user?.fullName || "Pharmacy";

  const getStatus = (status) => {
    const colors = {
      completed:
        "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
      processing:
        "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
      pending:
        "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
    };

    return colors[status] || colors.pending;
  };

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <section>
        <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
          {t("portal")}
        </p>

        <h1 className="mt-1 text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
          {t("welcome")}, {userName}!
        </h1>

        <p className="mt-2 text-gray-600 dark:text-gray-400">
          {t("description")}
        </p>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.key}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {t(stat.key)}
                </p>

                <div className={`rounded-xl p-3 ${statColors[stat.color]}`}>
                  <Icon size={22} />
                </div>
              </div>

              <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
                {stat.value}
              </h2>

              <div className="mt-3 flex items-center gap-1 text-xs">
                {stat.trend === "up" ? (
                  <ArrowUpRight size={15} className="text-green-600" />
                ) : (
                  <ArrowDownRight size={15} className="text-orange-600" />
                )}

                <span
                  className={
                    stat.trend === "up"
                      ? "font-medium text-green-600"
                      : "font-medium text-orange-600"
                  }
                >
                  {stat.note}
                </span>
              </div>
            </div>
          );
        })}
      </section>

      {/* Quick Actions */}
      <section>
        <div className="mb-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {t("quickActions")}
          </h2>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {t("quickDesc")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.key}
                to={action.link}
                className="group rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-800 dark:hover:border-blue-600"
              >
                <div className="flex items-center justify-between">
                  <div className="rounded-xl bg-blue-100 p-3 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300">
                    <Icon size={23} />
                  </div>

                  <ArrowRight
                    size={19}
                    className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                  />
                </div>

                <h3 className="mt-4 font-semibold text-gray-900 dark:text-white">
                  {t(action.key)}
                </h3>

                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  {t(action.desc)}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Inventory and Stock Alerts */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-gray-900 dark:text-white">
                {t("overview")}
              </h2>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {t("overviewDesc")}
              </p>
            </div>

            <TrendingUp className="text-blue-600" size={23} />
          </div>

          <div className="space-y-6">
            {inventory.map((item) => (
              <div key={item.key}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-gray-700 dark:text-gray-300">
                    {t(item.key)}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400">
                    {item.percent}%
                  </span>
                </div>

                <div className="h-2.5 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <Link
            to="/pharmacy/inventory"
            className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400"
          >
            {t("viewInventory")} <ArrowRight size={16} />
          </Link>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-gray-900 dark:text-white">
                {t("stockAlerts")}
              </h2>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {t("stockAlertsDesc")}
              </p>
            </div>

            <AlertTriangle className="text-orange-500" size={23} />
          </div>

          <div className="space-y-4">
            {stockAlerts.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-3 rounded-xl bg-gray-50 p-4 dark:bg-gray-700/50"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="rounded-lg bg-orange-100 p-2 text-orange-600 dark:bg-orange-900/40 dark:text-orange-300">
                    <Pill size={19} />
                  </div>

                  <span className="truncate text-sm font-medium text-gray-800 dark:text-white">
                    {item.name}
                  </span>
                </div>

                <span className={`whitespace-nowrap text-sm font-semibold ${item.color}`}>
                  {item.stock} {t("remaining")}
                </span>
              </div>
            ))}
          </div>

          <Link
            to="/pharmacy/inventory"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400"
          >
            {t("viewInventory")} <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Recent Orders */}
      <section className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold text-gray-900 dark:text-white">
              {t("recentOrders")}
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {t("recentOrdersDesc")}
            </p>
          </div>

          <ShoppingCart className="text-blue-600" size={23} />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 text-xs uppercase text-gray-500 dark:border-gray-700 dark:text-gray-400">
                <th className="px-3 py-3 font-medium">{t("order")}</th>
                <th className="px-3 py-3 font-medium">{t("customer")}</th>
                <th className="px-3 py-3 font-medium">{t("date")}</th>
                <th className="px-3 py-3 font-medium">{t("amount")}</th>
                <th className="px-3 py-3 font-medium">{t("status")}</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-gray-100 last:border-0 dark:border-gray-700"
                >
                  <td className="px-3 py-4 font-medium text-blue-600 dark:text-blue-400">
                    {order.id}
                  </td>

                  <td className="px-3 py-4 text-gray-700 dark:text-gray-300">
                    {order.customer}
                  </td>

                  <td className="px-3 py-4 text-gray-500 dark:text-gray-400">
                    {order.date}
                  </td>

                  <td className="px-3 py-4 font-medium text-gray-800 dark:text-white">
                    {order.amount}
                  </td>

                  <td className="px-3 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${getStatus(order.status)}`}
                    >
                      {t(order.status)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Link
          to="/pharmacy/medicines"
          className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-teal-600 hover:text-teal-700 dark:text-teal-400"
        >
          {t("viewAllOrders")} <ArrowRight size={16} />
        </Link>
      </section>
    </div>
  );
}

export default Dashboard;
