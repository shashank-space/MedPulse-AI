
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  ArrowLeftRight,
  Package,
  Clock,
  CheckCircle,
  Truck,
  XCircle,
  Filter,
  Eye,
  X,
  Save,
  CalendarDays,
  MapPin,
} from "lucide-react";

const initialTransfers = [
  {
    id: 1,
    transferId: "TRF-2026-001",
    medicine: "Paracetamol 500mg",
    quantity: 200,
    from: "PHC Ashta",
    to: "PHC Sehore",
    date: "2026-11-20",
    expectedDate: "2026-11-27",
    type: "Outgoing",
    status: "In Transit",
    notes: "Urgent stock requirement",
  },
  {
    id: 2,
    transferId: "TRF-2026-002",
    medicine: "Amoxicillin 250mg",
    quantity: 100,
    from: "District Warehouse",
    to: "PHC Ashta",
    date: "2026-11-19",
    expectedDate: "2026-11-25",
    type: "Incoming",
    status: "Completed",
    notes: "Monthly stock allocation",
  },
  {
    id: 3,
    transferId: "TRF-2026-003",
    medicine: "ORS Sachets",
    quantity: 300,
    from: "PHC Bhopal",
    to: "PHC Ashta",
    date: "2026-11-22",
    expectedDate: "2026-11-29",
    type: "Incoming",
    status: "Pending",
    notes: "Seasonal demand",
  },
  {
    id: 4,
    transferId: "TRF-2026-004",
    medicine: "Cetirizine 10mg",
    quantity: 150,
    from: "PHC Ashta",
    to: "PHC Indore",
    date: "2026-11-18",
    expectedDate: "2026-11-24",
    type: "Outgoing",
    status: "Completed",
    notes: "Stock redistribution",
  },
  {
    id: 5,
    transferId: "TRF-2026-005",
    medicine: "Iron Folic Acid",
    quantity: 250,
    from: "District Warehouse",
    to: "PHC Ashta",
    date: "2026-11-23",
    expectedDate: "2026-12-01",
    type: "Incoming",
    status: "Rejected",
    notes: "Request quantity not approved",
  },
];

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder:text-gray-400 dark:focus:ring-blue-900";

const labelClass =
  "mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300";

const statusStyles = {
  Pending:
    "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
  "In Transit":
    "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  Completed:
    "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
  Rejected:
    "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
};

export default function Transfers() {
  const [transfers, setTransfers] = useState(() => {
    try {
      const saved = localStorage.getItem("medpulse_phc_transfers");
      return saved ? JSON.parse(saved) : initialTransfers;
    } catch {
      return initialTransfers;
    }
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [selectedTransfer, setSelectedTransfer] = useState(null);

  const emptyForm = {
    medicine: "",
    quantity: "",
    from: "PHC Ashta",
    to: "",
    expectedDate: "",
    type: "Outgoing",
    notes: "",
  };

  const [form, setForm] = useState(emptyForm);

  const saveTransfers = (updated) => {
    setTransfers(updated);
    localStorage.setItem(
      "medpulse_phc_transfers",
      JSON.stringify(updated)
    );
  };

  const stats = useMemo(
    () => ({
      total: transfers.length,
      pending: transfers.filter((t) => t.status === "Pending").length,
      inTransit: transfers.filter((t) => t.status === "In Transit").length,
      completed: transfers.filter((t) => t.status === "Completed").length,
    }),
    [transfers]
  );

  const filteredTransfers = useMemo(() => {
    return transfers.filter((transfer) => {
      const searchMatch =
        transfer.medicine.toLowerCase().includes(search.toLowerCase()) ||
        transfer.transferId.toLowerCase().includes(search.toLowerCase()) ||
        transfer.from.toLowerCase().includes(search.toLowerCase()) ||
        transfer.to.toLowerCase().includes(search.toLowerCase());

      const statusMatch =
        statusFilter === "All" || transfer.status === statusFilter;

      const typeMatch =
        typeFilter === "All" || transfer.type === typeFilter;

      return searchMatch && statusMatch && typeMatch;
    });
  }, [transfers, search, statusFilter, typeFilter]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const quantity = Number(form.quantity);

    if (
      !form.medicine.trim() ||
      !form.from.trim() ||
      !form.to.trim() ||
      form.from.trim().toLowerCase() === form.to.trim().toLowerCase() ||
      !form.expectedDate ||
      !Number.isInteger(quantity) ||
      quantity <= 0
    ) {
      alert("Please enter valid transfer details. Source and destination must be different.");
      return;
    }

    const newTransfer = {
      ...form,
      id: Date.now(),
      transferId: `TRF-${new Date().getFullYear()}-${String(
        transfers.length + 1
      ).padStart(3, "0")}`,
      quantity,
      date: new Date().toISOString().split("T")[0],
      status: "Pending",
    };

    saveTransfers([newTransfer, ...transfers]);
    setShowModal(false);
    setForm(emptyForm);
  };

  const updateStatus = (id, newStatus) => {
    const updated = transfers.map((transfer) =>
      transfer.id === id
        ? { ...transfer, status: newStatus }
        : transfer
    );

    saveTransfers(updated);
    setSelectedTransfer(null);
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setTypeFilter("All");
  };

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const statCards = [
    {
      title: "Total Transfers",
      value: stats.total,
      icon: ArrowLeftRight,
      color:
        "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300",
    },
    {
      title: "Pending Transfers",
      value: stats.pending,
      icon: Clock,
      color:
        "bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-300",
    },
    {
      title: "In Transit",
      value: stats.inTransit,
      icon: Truck,
      color:
        "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300",
    },
    {
      title: "Completed",
      value: stats.completed,
      icon: CheckCircle,
      color:
        "bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-300",
    },
  ];

  return (
    <div className="space-y-7">
      {/* Header */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
            Medicine Transfers
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Manage incoming and outgoing medicine stock transfers.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setForm(emptyForm);
            setShowModal(true);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <Plus size={18} />
          New Transfer
        </button>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((item) => {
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
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search medicine, transfer ID or PHC..."
              className={`${inputClass} pl-10`}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={inputClass}
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="In Transit">In Transit</option>
            <option value="Completed">Completed</option>
            <option value="Rejected">Rejected</option>
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className={inputClass}
          >
            <option value="All">All Transfer Types</option>
            <option value="Incoming">Incoming</option>
            <option value="Outgoing">Outgoing</option>
          </select>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing{" "}
            <span className="font-semibold text-gray-800 dark:text-white">
              {filteredTransfers.length}
            </span>{" "}
            transfers
          </p>

          <button
            type="button"
            onClick={resetFilters}
            className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400"
          >
            Reset Filters
          </button>
        </div>
      </section>

      {/* Transfers Table */}
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-gray-700">
          <div>
            <h2 className="font-semibold text-gray-900 dark:text-white">
              Transfer Records
            </h2>

            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Track medicine movement between healthcare centres.
            </p>
          </div>

          <Package
            size={22}
            className="text-blue-600 dark:text-blue-400"
          />
        </div>

        {filteredTransfers.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <Package
              size={40}
              className="mx-auto text-gray-300 dark:text-gray-600"
            />

            <h3 className="mt-4 font-semibold text-gray-800 dark:text-white">
              No transfers found
            </h3>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-xs uppercase text-gray-500 dark:border-gray-700 dark:bg-gray-700/40 dark:text-gray-400">
                  <th className="px-5 py-4 font-semibold">Transfer ID</th>
                  <th className="px-4 py-4 font-semibold">Medicine</th>
                  <th className="px-4 py-4 font-semibold">From</th>
                  <th className="px-4 py-4 font-semibold">To</th>
                  <th className="px-4 py-4 font-semibold">Quantity</th>
                  <th className="px-4 py-4 font-semibold">Date</th>
                  <th className="px-4 py-4 font-semibold">Type</th>
                  <th className="px-4 py-4 font-semibold">Status</th>
                  <th className="px-4 py-4 font-semibold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {filteredTransfers.map((transfer) => (
                  <tr
                    key={transfer.id}
                    className="transition hover:bg-gray-50/70 dark:hover:bg-gray-700/20"
                  >
                    <td className="whitespace-nowrap px-5 py-4 font-medium text-blue-600 dark:text-blue-400">
                      {transfer.transferId}
                    </td>

                    <td className="px-4 py-4 font-semibold text-gray-800 dark:text-white">
                      {transfer.medicine}
                    </td>

                    <td className="px-4 py-4 text-gray-600 dark:text-gray-300">
                      {transfer.from}
                    </td>

                    <td className="px-4 py-4 text-gray-600 dark:text-gray-300">
                      {transfer.to}
                    </td>

                    <td className="px-4 py-4 font-semibold text-gray-800 dark:text-white">
                      {transfer.quantity} units
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 text-gray-600 dark:text-gray-300">
                      {formatDate(transfer.date)}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          transfer.type === "Incoming"
                            ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
                            : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
                        }`}
                      >
                        {transfer.type}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[transfer.status]}`}
                      >
                        {transfer.status}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <button
                        type="button"
                        onClick={() => setSelectedTransfer(transfer)}
                        title="View transfer details"
                        className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20"
                      >
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* New Transfer Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/60 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-gray-200 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-800">
            <div className="flex items-center justify-between border-b border-gray-200 p-5 dark:border-gray-700">
              <div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                  Create Medicine Transfer
                </h2>

                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Enter the source, destination and medicine details.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-5">
              <div>
                <label className={labelClass}>Medicine Name</label>
                <input
                  required
                  value={form.medicine}
                  onChange={(e) =>
                    setForm({ ...form, medicine: e.target.value })
                  }
                  className={inputClass}
                  placeholder="Enter medicine name and strength"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Quantity</label>
                  <input
                    required
                    type="number"
                    min="1"
                    step="1"
                    value={form.quantity}
                    onChange={(e) =>
                      setForm({ ...form, quantity: e.target.value })
                    }
                    className={inputClass}
                    placeholder="Enter quantity"
                  />
                </div>

                <div>
                  <label className={labelClass}>Transfer Type</label>
                  <select
                    value={form.type}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        type: e.target.value,
                        from:
                          e.target.value === "Outgoing"
                            ? "PHC Ashta"
                            : "District Warehouse",
                        to:
                          e.target.value === "Outgoing"
                            ? ""
                            : "PHC Ashta",
                      })
                    }
                    className={inputClass}
                  >
                    <option value="Outgoing">Outgoing</option>
                    <option value="Incoming">Incoming</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Source</label>
                  <input
                    required
                    value={form.from}
                    onChange={(e) =>
                      setForm({ ...form, from: e.target.value })
                    }
                    className={inputClass}
                    placeholder="Source location"
                  />
                </div>

                <div>
                  <label className={labelClass}>Destination</label>
                  <input
                    required
                    value={form.to}
                    onChange={(e) =>
                      setForm({ ...form, to: e.target.value })
                    }
                    className={inputClass}
                    placeholder="Destination location"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>Expected Delivery Date</label>
                  <input
                    required
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                    value={form.expectedDate}
                    onChange={(e) =>
                      setForm({ ...form, expectedDate: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Notes</label>
                <textarea
                  rows="3"
                  value={form.notes}
                  onChange={(e) =>
                    setForm({ ...form, notes: e.target.value })
                  }
                  className={inputClass}
                  placeholder="Add transfer notes (optional)"
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-gray-200 pt-4 dark:border-gray-700">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  <Save size={16} />
                  Create Transfer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Transfer Details Modal */}
      {selectedTransfer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/60 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-gray-200 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-800">
            <div className="flex items-center justify-between border-b border-gray-200 p-5 dark:border-gray-700">
              <div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                  Transfer Details
                </h2>

                <p className="mt-1 text-xs text-blue-600 dark:text-blue-400">
                  {selectedTransfer.transferId}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedTransfer(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Medicine
                </p>

                <p className="mt-1 font-semibold text-gray-900 dark:text-white">
                  {selectedTransfer.medicine}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Quantity
                  </p>
                  <p className="mt-1 font-semibold text-gray-800 dark:text-white">
                    {selectedTransfer.quantity} units
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Transfer Type
                  </p>
                  <p className="mt-1 font-semibold text-gray-800 dark:text-white">
                    {selectedTransfer.type}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Source
                  </p>
                  <p className="mt-1 text-sm text-gray-800 dark:text-white">
                    {selectedTransfer.from}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Destination
                  </p>
                  <p className="mt-1 text-sm text-gray-800 dark:text-white">
                    {selectedTransfer.to}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Transfer Date
                  </p>
                  <p className="mt-1 text-sm text-gray-800 dark:text-white">
                    {formatDate(selectedTransfer.date)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Expected Date
                  </p>
                  <p className="mt-1 text-sm text-gray-800 dark:text-white">
                    {formatDate(selectedTransfer.expectedDate)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[selectedTransfer.status]}`}
                >
                  {selectedTransfer.status}
                </span>
              </div>

              {selectedTransfer.notes && (
                <div className="rounded-xl bg-gray-50 p-4 dark:bg-gray-700/50">
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                    Notes
                  </p>
                  <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">
                    {selectedTransfer.notes}
                  </p>
                </div>
              )}

              {selectedTransfer.status === "Pending" && (
                <div className="flex flex-col gap-3 border-t border-gray-200 pt-4 sm:flex-row dark:border-gray-700">
                  <button
                    type="button"
                    onClick={() =>
                      updateStatus(selectedTransfer.id, "Rejected")
                    }
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-900/20"
                  >
                    <XCircle size={17} />
                    Reject
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      updateStatus(selectedTransfer.id, "In Transit")
                    }
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    <Truck size={17} />
                    Dispatch
                  </button>
                </div>
              )}

              {selectedTransfer.status === "In Transit" && (
                <button
                  type="button"
                  onClick={() =>
                    updateStatus(selectedTransfer.id, "Completed")
                  }
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
                >
                  <CheckCircle size={17} />
                  Mark as Completed
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
