import { useMemo, useState } from "react";
import { CheckCircle2, MapPin } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import SearchBar from "../../components/common/SearchBar";
import Table from "../../components/common/Table";
import Toast from "../../components/common/Toast";
import { getAdminPharmacies, saveAdminPharmacies } from "./adminData";

export default function AdminPharmacies() {
  const [pharmacies, setPharmacies] = useState(getAdminPharmacies);
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return pharmacies.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.license.toLowerCase().includes(q)
    );
  }, [pharmacies, search]);

  const toggleVerify = (pharmacy) => {
    const updated = pharmacies.map((p) =>
      p.id === pharmacy.id ? { ...p, verified: !p.verified } : p
    );
    setPharmacies(updated);
    saveAdminPharmacies(updated);
    setToast(
      `${pharmacy.name} ${!pharmacy.verified ? "verified" : "moved to pending"}.`
    );
  };

  const columns = [
    {
      key: "name",
      label: "Pharmacy",
      render: (r) => (
        <div className="flex items-center gap-2.5">
          <div className="rounded-xl bg-teal-50 p-2 text-teal-600 dark:bg-teal-950/60 dark:text-teal-300">
            <MapPin size={15} />
          </div>
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">{r.name}</p>
            <p className="text-xs text-slate-400">License: {r.license}</p>
          </div>
        </div>
      ),
    },
    { key: "city", label: "City" },
    { key: "skus", label: "Active SKUs" },
    { key: "lowStock", label: "Low Stock Alerts" },
    {
      key: "verified",
      label: "Verification",
      render: (r) => (
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
            r.verified
              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
              : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
          }`}
        >
          {r.verified ? "Verified" : "Pending"}
        </span>
      ),
    },
    {
      key: "action",
      label: "Action",
      render: (r) => (
        <button
          type="button"
          onClick={() => toggleVerify(r)}
          className="btn-secondary px-3 py-1.5 text-xs"
        >
          <CheckCircle2 size={14} />
          {r.verified ? "Revoke" : "Verify"}
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Partner Network"
        title="Pharmacy Management"
        description="Verify drug licenses, inspect SKU coverage, and audit low-stock compliance."
      />

      {toast && <Toast message={toast} onClose={() => setToast("")} />}

      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search pharmacy name, city, or license..."
        className="max-w-md"
      />

      <Table columns={columns} data={filtered} />
    </div>
  );
}
