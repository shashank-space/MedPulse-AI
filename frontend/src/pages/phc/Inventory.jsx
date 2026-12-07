
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Package,
  AlertTriangle,
  Clock,
  Boxes,
  Filter,
  Edit,
  Trash2,
  X,
  Save,
  RefreshCw,
} from "lucide-react";

const initialMedicines = [
  {
    id: 1,
    name: "Paracetamol 500mg",
    category: "Pain Relief",
    batch: "PCM2026001",
    quantity: 850,
    minStock: 200,
    expiry: "2027-08-15",
    supplier: "District Medical Store",
  },
  {
    id: 2,
    name: "Amoxicillin 250mg",
    category: "Antibiotics",
    batch: "AMX2026002",
    quantity: 120,
    minStock: 150,
    expiry: "2027-04-20",
    supplier: "District Medical Store",
  },
  {
    id: 3,
    name: "ORS Sachet",
    category: "General Medicine",
    batch: "ORS2026003",
    quantity: 540,
    minStock: 100,
    expiry: "2027-12-10",
    supplier: "Government Medical Supply",
  },
  {
    id: 4,
    name: "Cetirizine 10mg",
    category: "Allergy",
    batch: "CET2026004",
    quantity: 75,
    minStock: 100,
    expiry: "2027-02-18",
    supplier: "District Medical Store",
  },
  {
    id: 5,
    name: "Iron Folic Acid",
    category: "Supplements",
    batch: "IFA2026005",
    quantity: 400,
    minStock: 150,
    expiry: "2026-12-15",
    supplier: "Government Medical Supply",
  },
];

const getStockStatus = (medicine) => {
  if (medicine.quantity <= 0) return "Out of Stock";
  if (medicine.quantity <= medicine.minStock) return "Low Stock";
  return "Available";
};

const getExpiryStatus = (date) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expiry = new Date(`${date}T00:00:00`);
  const days = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));

  if (days < 0) return "Expired";
  if (days <= 90) return "Expiring Soon";
  return "Valid";
};

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder:text-gray-400 dark:focus:ring-blue-900";

const labelClass =
  "mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300";

export default function Inventory() {
  const [medicines, setMedicines] = useState(() => {
    try {
      const saved = localStorage.getItem("medpulse_phc_inventory");
      return saved ? JSON.parse(saved) : initialMedicines;
    } catch {
      return initialMedicines;
    }
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState(null);

  const emptyForm = {
    name: "",
    category: "General Medicine",
    batch: "",
    quantity: "",
    minStock: "",
    expiry: "",
    supplier: "",
  };

  const [form, setForm] = useState(emptyForm);

  const saveMedicines = (updated) => {
    setMedicines(updated);
    localStorage.setItem(
      "medpulse_phc_inventory",
      JSON.stringify(updated)
    );
  };

  const stats = useMemo(() => {
    return {
      total: medicines.length,
      available: medicines.filter(
        (item) => getStockStatus(item) === "Available"
      ).length,
      lowStock: medicines.filter(
        (item) => getStockStatus(item) === "Low Stock"
      ).length,
      expired: medicines.filter(
        (item) => getExpiryStatus(item.expiry) === "Expired"
      ).length,
    };
  }, [medicines]);

  const categories = [
    "All",
    ...new Set(medicines.map((item) => item.category)),
  ];

  const filteredMedicines = medicines.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.batch.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || item.category === category;

    const stockStatus = getStockStatus(item);
    const expiryStatus = getExpiryStatus(item.expiry);

    const matchesStatus =
      status === "All" ||
      (status === "Low Stock" && stockStatus === "Low Stock") ||
      (status === "Out of Stock" && stockStatus === "Out of Stock") ||
      (status === "Expiring Soon" && expiryStatus === "Expiring Soon") ||
      (status === "Expired" && expiryStatus === "Expired");

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const openAddModal = () => {
    setEditingMedicine(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (medicine) => {
    setEditingMedicine(medicine);
    setForm({
      ...medicine,
      quantity: String(medicine.quantity),
      minStock: String(medicine.minStock),
    });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const quantity = Number(form.quantity);
    const minStock = Number(form.minStock);

    if (
      !form.name.trim() ||
      !form.batch.trim() ||
      !form.expiry ||
      !Number.isFinite(quantity) ||
      !Number.isFinite(minStock) ||
      quantity < 0 ||
      minStock < 0
    ) {
      alert("Please enter valid medicine details.");
      return;
    }

    if (editingMedicine) {
      const updated = medicines.map((item) =>
        item.id === editingMedicine.id
          ? {
              ...form,
              id: item.id,
              quantity,
              minStock,
            }
          : item
      );

      saveMedicines(updated);
    } else {
      const newMedicine = {
        ...form,
        id: Date.now(),
        quantity,
        minStock,
      };

      saveMedicines([...medicines, newMedicine]);
    }

    setShowModal(false);
    setForm(emptyForm);
    setEditingMedicine(null);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to remove this medicine?")) {
      return;
    }

    saveMedicines(medicines.filter((item) => item.id !== id));
  };

  const resetInventory = () => {
    if (!window.confirm("Reset inventory to the initial demo data?")) {
      return;
    }

    saveMedicines(initialMedicines);
  };

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setStatus("All");
  };

  const stockBadge = (medicine) => {
    const value = getStockStatus(medicine);

    const styles = {
      Available:
        "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
      "Low Stock":
        "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
      "Out of Stock":
        "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
    };

    return (
      <span
        className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${styles[value]}`}
      >
        {value}
      </span>
    );
  };

  const expiryBadge = (date) => {
    const value = getExpiryStatus(date);

    const styles = {
      Valid: "text-green-700 dark:text-green-400",
      "Expiring Soon": "text-orange-700 dark:text-orange-400",
      Expired: "text-red-700 dark:text-red-400",
    };

    return (
      <span className={`whitespace-nowrap text-xs font-semibold ${styles[value]}`}>
        {value}
      </span>
    );
  };

  const statsCards = [
    {
      title: "Total Medicines",
      value: stats.total,
      icon: Package,
      color:
        "bg-blue-50 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300",
    },
    {
      title: "Available Stock",
      value: stats.available,
      icon: Boxes,
      color:
        "bg-green-50 text-green-600 dark:bg-green-900/40 dark:text-green-300",
    },
    {
      title: "Low Stock",
      value: stats.lowStock,
      icon: AlertTriangle,
      color:
        "bg-orange-50 text-orange-600 dark:bg-orange-900/40 dark:text-orange-300",
    },
    {
      title: "Expired Medicines",
      value: stats.expired,
      icon: Clock,
      color:
        "bg-red-50 text-red-600 dark:bg-red-900/40 dark:text-red-300",
    },
  ];

  return (
    <div className="space-y-7">
      {/* Header */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
            Medicine Inventory
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Manage medicine stock, batches and expiry information.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={resetInventory}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
          >
            <RefreshCw size={16} />
            Reset Demo Data
          </button>

          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus size={18} />
            Add Medicine
          </button>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statsCards.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {item.title}
                  </p>

                  <h2 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                    {item.value}
                  </h2>
                </div>

                <div className={`rounded-xl p-3 ${item.color}`}>
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Filters */}
      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div className="mb-4 flex items-center gap-2">
          <Filter size={19} className="text-blue-600 dark:text-blue-400" />
          <h2 className="font-semibold text-gray-900 dark:text-white">
            Search and Filters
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
              placeholder="Search medicine or batch..."
              className={`${inputClass} pl-10`}
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={inputClass}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "All Categories" : item}
              </option>
            ))}
          </select>

          <div className="relative">
            <Filter
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className={`${inputClass} pl-10`}
            >
              <option value="All">All Statuses</option>
              <option value="Low Stock">Low Stock</option>
              <option value="Out of Stock">Out of Stock</option>
              <option value="Expiring Soon">Expiring Soon</option>
              <option value="Expired">Expired</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {filteredMedicines.length} medicines found
          </p>

          <button
            type="button"
            onClick={resetFilters}
            className="text-sm font-medium text-blue-600 transition hover:text-blue-700 dark:text-blue-400"
          >
            Reset Filters
          </button>
        </div>
      </section>

      {/* Inventory Table */}
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-gray-700">
          <div>
            <h2 className="font-semibold text-gray-900 dark:text-white">
              Inventory Records
            </h2>

            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              {filteredMedicines.length} medicines found
            </p>
          </div>

          <Package size={22} className="text-blue-600 dark:text-blue-400" />
        </div>

        {filteredMedicines.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <Package
              className="mx-auto mb-3 text-gray-300 dark:text-gray-600"
              size={35}
            />

            <p className="font-medium text-gray-700 dark:text-white">
              No medicines found
            </p>

            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Try changing your search or filters.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 text-sm font-semibold text-blue-600 dark:text-blue-400"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500 dark:bg-gray-700/40 dark:text-gray-400">
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="px-5 py-4 font-semibold">Medicine</th>
                  <th className="px-5 py-4 font-semibold">Batch Number</th>
                  <th className="px-5 py-4 font-semibold">Category</th>
                  <th className="px-5 py-4 font-semibold">Quantity</th>
                  <th className="px-5 py-4 font-semibold">Expiry Date</th>
                  <th className="px-5 py-4 font-semibold">Stock Status</th>
                  <th className="px-5 py-4 font-semibold">Expiry Status</th>
                  <th className="px-5 py-4 font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {filteredMedicines.map((medicine) => (
                  <tr
                    key={medicine.id}
                    className="transition hover:bg-gray-50/70 dark:hover:bg-gray-700/20"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-800 dark:text-white">
                        {medicine.name}
                      </p>

                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                        {medicine.supplier}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                      {medicine.batch}
                    </td>

                    <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                      {medicine.category}
                    </td>

                    <td className="px-5 py-4">
                      <span className="font-semibold text-gray-800 dark:text-white">
                        {medicine.quantity}
                      </span>

                      <span className="ml-1 text-xs text-gray-500 dark:text-gray-400">
                        units
                      </span>

                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                        Minimum: {medicine.minStock}
                      </p>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-gray-600 dark:text-gray-300">
                      {new Date(
                        `${medicine.expiry}T00:00:00`
                      ).toLocaleDateString("en-IN")}
                    </td>

                    <td className="px-5 py-4">
                      {stockBadge(medicine)}
                    </td>

                    <td className="px-5 py-4">
                      {expiryBadge(medicine.expiry)}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(medicine)}
                          title="Edit medicine"
                          className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20"
                        >
                          <Edit size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(medicine.id)}
                          title="Delete medicine"
                          className="rounded-lg p-2 text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/60 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-gray-200 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-800">
            <div className="flex items-center justify-between border-b border-gray-200 p-5 dark:border-gray-700">
              <div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                  {editingMedicine ? "Update Medicine" : "Add New Medicine"}
                </h2>

                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Enter the medicine and stock details.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Medicine Name</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                    className={inputClass}
                    placeholder="Enter medicine name"
                  />
                </div>

                <div>
                  <label className={labelClass}>Category</label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option>General Medicine</option>
                    <option>Pain Relief</option>
                    <option>Antibiotics</option>
                    <option>Allergy</option>
                    <option>Supplements</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Batch Number</label>
                  <input
                    required
                    value={form.batch}
                    onChange={(e) =>
                      setForm({ ...form, batch: e.target.value })
                    }
                    className={inputClass}
                    placeholder="Enter batch number"
                  />
                </div>

                <div>
                  <label className={labelClass}>Supplier</label>
                  <input
                    value={form.supplier}
                    onChange={(e) =>
                      setForm({ ...form, supplier: e.target.value })
                    }
                    className={inputClass}
                    placeholder="Supplier name"
                  />
                </div>

                <div>
                  <label className={labelClass}>Available Quantity</label>
                  <input
                    required
                    type="number"
                    min="0"
                    value={form.quantity}
                    onChange={(e) =>
                      setForm({ ...form, quantity: e.target.value })
                    }
                    className={inputClass}
                    placeholder="Enter quantity"
                  />
                </div>

                <div>
                  <label className={labelClass}>Minimum Stock</label>
                  <input
                    required
                    type="number"
                    min="0"
                    value={form.minStock}
                    onChange={(e) =>
                      setForm({ ...form, minStock: e.target.value })
                    }
                    className={inputClass}
                    placeholder="Minimum stock level"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>Expiry Date</label>
                  <input
                    required
                    type="date"
                    value={form.expiry}
                    onChange={(e) =>
                      setForm({ ...form, expiry: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-gray-200 pt-4 dark:border-gray-700">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  <Save size={16} />
                  {editingMedicine ? "Save Changes" : "Add Medicine"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
