import { useMemo, useState } from "react";
import PageHeader from "../../components/common/PageHeader";
import SearchBar from "../../components/common/SearchBar";
import Table from "../../components/common/Table";
import { getAdminInventory } from "./adminData";

export default function AdminInventory() {
  const inventory = useMemo(() => getAdminInventory(), []);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const filtered = useMemo(() => {
    return inventory.filter((item) => {
      const q = search.toLowerCase();
      const matchesQ =
        item.medicine.toLowerCase().includes(q) ||
        item.node.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      const matchesStatus = statusFilter === "ALL" || item.status === statusFilter;
      return matchesQ && matchesStatus;
    });
  }, [inventory, search, statusFilter]);

  const columns = [
    { key: "medicine", label: "Medicine", render: (r) => <span className="font-semibold text-slate-900 dark:text-white">{r.medicine}</span> },
    { key: "category", label: "Category" },
    { key: "node", label: "Facility / Pharmacy" },
    { key: "stock", label: "Units", render: (r) => `${r.stock} units` },
    {
      key: "status",
      label: "Status",
      render: (r) => (
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
            r.status === "IN_STOCK"
              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
              : r.status === "LOW_STOCK"
              ? "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
              : "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
          }`}
        >
          {r.status.replace("_", " ")}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Supply Visibility"
        title="Global Inventory Monitor"
        description="Inspect medicine stock levels across all connected pharmacies and PHCs."
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search medicine, category, or facility..."
          className="sm:w-80"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input-field sm:w-48"
        >
          <option value="ALL">All Statuses</option>
          <option value="IN_STOCK">In Stock</option>
          <option value="LOW_STOCK">Low Stock</option>
          <option value="OUT_OF_STOCK">Out of Stock</option>
        </select>
      </div>

      <Table columns={columns} data={filtered} />
    </div>
  );
}
