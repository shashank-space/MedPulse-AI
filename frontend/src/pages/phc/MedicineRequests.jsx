
import { useCallback, useMemo, useState } from "react";
import useWorkflowSync from "../../hooks/useWorkflowSync";
import { createDeliveryDispatch, createPhcMedicineRequest } from "../../services/workflowHub";
import {
  Search,
  Plus,
  ClipboardList,
  Clock,
  CheckCircle,
  XCircle,
  Package,
  Filter,
  Eye,
  X,
  Save,
  CalendarDays,
  AlertTriangle,
} from "lucide-react";

const initialRequests = [
  {
    id: 1,
    requestId: "REQ-2026-001",
    medicine: "Paracetamol 500mg",
    quantity: 500,
    requestedBy: "PHC Ashta",
    date: "2026-11-20",
    neededBy: "2026-11-28",
    priority: "High",
    status: "Pending",
    reason: "Low medicine stock",
  },
  {
    id: 2,
    requestId: "REQ-2026-002",
    medicine: "Amoxicillin 250mg",
    quantity: 200,
    requestedBy: "PHC Sehore",
    date: "2026-11-21",
    neededBy: "2026-12-02",
    priority: "Medium",
    status: "Approved",
    reason: "Monthly medicine requirement",
  },
  {
    id: 3,
    requestId: "REQ-2026-003",
    medicine: "ORS Sachet",
    quantity: 300,
    requestedBy: "PHC Bhopal",
    date: "2026-11-18",
    neededBy: "2026-11-25",
    priority: "High",
    status: "Fulfilled",
    reason: "Seasonal demand",
  },
  {
    id: 4,
    requestId: "REQ-2026-004",
    medicine: "Cetirizine 10mg",
    quantity: 150,
    requestedBy: "PHC Ashta",
    date: "2026-11-22",
    neededBy: "2026-12-05",
    priority: "Low",
    status: "Rejected",
    reason: "Sufficient stock available",
  },
  {
    id: 5,
    requestId: "REQ-2026-005",
    medicine: "Iron Folic Acid",
    quantity: 400,
    requestedBy: "PHC Indore",
    date: "2026-11-23",
    neededBy: "2026-12-01",
    priority: "Medium",
    status: "Pending",
    reason: "Regular patient requirement",
  },
];

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder:text-gray-400 dark:focus:ring-blue-900";

const labelClass =
  "mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300";

export default function MedicineRequests() {
  const [requests, setRequests] = useState(() => {
    try {
      const saved = localStorage.getItem("medpulse_phc_requests");
      return saved ? JSON.parse(saved) : initialRequests;
    } catch {
      return initialRequests;
    }
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);

  const emptyForm = {
    medicine: "",
    quantity: "",
    requestedBy: "",
    neededBy: "",
    priority: "Medium",
    reason: "",
  };

  const [form, setForm] = useState(emptyForm);

  const saveRequests = (updated) => {
    setRequests(updated);
    localStorage.setItem(
      "medpulse_phc_requests",
      JSON.stringify(updated)
    );
  };

  useWorkflowSync(
    useCallback(() => {
      try {
        const saved = localStorage.getItem("medpulse_phc_requests");
        if (saved) setRequests(JSON.parse(saved));
      } catch {
        // Ignore parse error
      }
    }, [])
  );

  const stats = useMemo(
    () => ({
      total: requests.length,
      pending: requests.filter((r) => r.status === "Pending").length,
      approved: requests.filter((r) => r.status === "Approved").length,
      fulfilled: requests.filter((r) => r.status === "Fulfilled").length,
      rejected: requests.filter((r) => r.status === "Rejected").length,
    }),
    [requests]
  );

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const searchMatch =
        request.medicine.toLowerCase().includes(search.toLowerCase()) ||
        request.requestId.toLowerCase().includes(search.toLowerCase()) ||
        request.requestedBy.toLowerCase().includes(search.toLowerCase());

      const statusMatch =
        statusFilter === "All" || request.status === statusFilter;

      const priorityMatch =
        priorityFilter === "All" || request.priority === priorityFilter;

      return searchMatch && statusMatch && priorityMatch;
    });
  }, [requests, search, statusFilter, priorityFilter]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const quantity = Number(form.quantity);

    if (
      !form.medicine.trim() ||
      !form.requestedBy.trim() ||
      !form.neededBy ||
      !form.reason.trim() ||
      !Number.isInteger(quantity) ||
      quantity <= 0
    ) {
      alert("Please enter valid request details.");
      return;
    }

    const newRequest = {
      ...form,
      id: Date.now(),
      requestId: `REQ-${new Date().getFullYear()}-${String(
        requests.length + 1
      ).padStart(3, "0")}`,
      quantity,
      date: new Date().toISOString().split("T")[0],
      status: "Pending",
    };

    saveRequests([newRequest, ...requests]);
    createPhcMedicineRequest(newRequest);
    setShowModal(false);
    setForm(emptyForm);
  };

  const updateStatus = (id, newStatus) => {
    const target = requests.find((r) => r.id === id);
    const updated = requests.map((request) =>
      request.id === id
        ? { ...request, status: newStatus }
        : request
    );

    if (target && newStatus === "Approved") {
      createDeliveryDispatch({
        orderRef: target.requestId || `REQ-${id}`,
        medicineSummary: `${target.medicine} (${target.quantity} units)`,
        pickupName: "Central District Medical Depot",
        pickupAddress: "Govindpura Supply Hub",
        dropoffName: target.requestedBy || "PHC Store",
        dropoffAddress: "Primary Health Centre Dispensary",
        priority: target.priority === "High" ? "URGENT" : "NORMAL",
      });
    }

    saveRequests(updated);
    setSelectedRequest(null);
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setPriorityFilter("All");
  };

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const statusStyles = {
    Pending:
      "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
    Approved:
      "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
    Fulfilled:
      "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
    Rejected:
      "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
  };

  const priorityStyles = {
    High: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
    Medium:
      "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
    Low: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
  };

  const statCards = [
    {
      title: "Total Requests",
      value: stats.total,
      icon: ClipboardList,
      color:
        "bg-blue-50 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300",
    },
    {
      title: "Pending Requests",
      value: stats.pending,
      icon: Clock,
      color:
        "bg-orange-50 text-orange-600 dark:bg-orange-900/40 dark:text-orange-300",
    },
    {
      title: "Approved Requests",
      value: stats.approved,
      icon: CheckCircle,
      color:
        "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300",
    },
    {
      title: "Fulfilled Requests",
      value: stats.fulfilled,
      icon: Package,
      color:
        "bg-green-50 text-green-600 dark:bg-green-900/40 dark:text-green-300",
    },
  ];

  return (
    <div className="space-y-7">
      {/* Header */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
            Medicine Requests
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Manage, review and track medicine requests from healthcare centres.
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
          New Request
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
              placeholder="Search medicine, request ID or PHC..."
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
            <option value="Approved">Approved</option>
            <option value="Fulfilled">Fulfilled</option>
            <option value="Rejected">Rejected</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className={inputClass}
          >
            <option value="All">All Priorities</option>
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing{" "}
            <span className="font-semibold text-gray-800 dark:text-white">
              {filteredRequests.length}
            </span>{" "}
            requests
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

      {/* Requests Table */}
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-gray-700">
          <div>
            <h2 className="font-semibold text-gray-900 dark:text-white">
              Request Records
            </h2>

            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Review and manage medicine requests
            </p>
          </div>

          <ClipboardList
            size={22}
            className="text-blue-600 dark:text-blue-400"
          />
        </div>

        {filteredRequests.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <Package
              size={40}
              className="mx-auto text-gray-300 dark:text-gray-600"
            />

            <h3 className="mt-4 font-semibold text-gray-800 dark:text-white">
              No requests found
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
                  <th className="px-5 py-4 font-semibold">Request ID</th>
                  <th className="px-4 py-4 font-semibold">Medicine</th>
                  <th className="px-4 py-4 font-semibold">Requested By</th>
                  <th className="px-4 py-4 font-semibold">Quantity</th>
                  <th className="px-4 py-4 font-semibold">Request Date</th>
                  <th className="px-4 py-4 font-semibold">Priority</th>
                  <th className="px-4 py-4 font-semibold">Status</th>
                  <th className="px-4 py-4 font-semibold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {filteredRequests.map((request) => (
                  <tr
                    key={request.id}
                    className="transition hover:bg-gray-50/70 dark:hover:bg-gray-700/20"
                  >
                    <td className="whitespace-nowrap px-5 py-4 font-medium text-blue-600 dark:text-blue-400">
                      {request.requestId}
                    </td>

                    <td className="px-4 py-4">
                      <p className="font-semibold text-gray-800 dark:text-white">
                        {request.medicine}
                      </p>
                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                        Needed by: {formatDate(request.neededBy)}
                      </p>
                    </td>

                    <td className="px-4 py-4 text-gray-600 dark:text-gray-300">
                      {request.requestedBy}
                    </td>

                    <td className="px-4 py-4 font-semibold text-gray-800 dark:text-white">
                      {request.quantity} units
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 text-gray-600 dark:text-gray-300">
                      {formatDate(request.date)}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityStyles[request.priority]}`}
                      >
                        {request.priority}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[request.status]}`}
                      >
                        {request.status}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <button
                        type="button"
                        onClick={() => setSelectedRequest(request)}
                        title="View request details"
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

      {/* New Request Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/60 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-gray-200 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-800">
            <div className="flex items-center justify-between border-b border-gray-200 p-5 dark:border-gray-700">
              <div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                  Create Medicine Request
                </h2>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Enter the required medicine details.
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
                  placeholder="Enter medicine name"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Quantity Required</label>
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
                  <label className={labelClass}>Requesting PHC</label>
                  <input
                    required
                    value={form.requestedBy}
                    onChange={(e) =>
                      setForm({ ...form, requestedBy: e.target.value })
                    }
                    className={inputClass}
                    placeholder="Enter PHC name"
                  />
                </div>

                <div>
                  <label className={labelClass}>Needed By</label>
                  <input
                    required
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                    value={form.neededBy}
                    onChange={(e) =>
                      setForm({ ...form, neededBy: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Priority</label>
                  <select
                    value={form.priority}
                    onChange={(e) =>
                      setForm({ ...form, priority: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClass}>Reason for Request</label>
                <textarea
                  required
                  rows="3"
                  value={form.reason}
                  onChange={(e) =>
                    setForm({ ...form, reason: e.target.value })
                  }
                  className={inputClass}
                  placeholder="Explain why this medicine is required..."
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
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  <Save size={16} />
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Request Details Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/60 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-gray-200 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-800">
            <div className="flex items-center justify-between border-b border-gray-200 p-5 dark:border-gray-700">
              <div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                  Request Details
                </h2>
                <p className="mt-1 text-xs text-blue-600 dark:text-blue-400">
                  {selectedRequest.requestId}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedRequest(null)}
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
                  {selectedRequest.medicine}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Quantity
                  </p>
                  <p className="mt-1 font-semibold text-gray-800 dark:text-white">
                    {selectedRequest.quantity} units
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Requesting PHC
                  </p>
                  <p className="mt-1 font-semibold text-gray-800 dark:text-white">
                    {selectedRequest.requestedBy}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Request Date
                  </p>
                  <p className="mt-1 text-sm text-gray-800 dark:text-white">
                    {formatDate(selectedRequest.date)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Needed By
                  </p>
                  <p className="mt-1 text-sm text-gray-800 dark:text-white">
                    {formatDate(selectedRequest.neededBy)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityStyles[selectedRequest.priority]}`}
                >
                  {selectedRequest.priority} Priority
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[selectedRequest.status]}`}
                >
                  {selectedRequest.status}
                </span>
              </div>

              <div className="rounded-xl bg-gray-50 p-4 dark:bg-gray-700/50">
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                  Reason for Request
                </p>
                <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">
                  {selectedRequest.reason}
                </p>
              </div>

              {selectedRequest.status === "Pending" && (
                <div className="flex flex-col gap-3 border-t border-gray-200 pt-4 sm:flex-row dark:border-gray-700">
                  <button
                    type="button"
                    onClick={() =>
                      updateStatus(selectedRequest.id, "Rejected")
                    }
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-900/20"
                  >
                    <XCircle size={17} />
                    Reject
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      updateStatus(selectedRequest.id, "Approved")
                    }
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
                  >
                    <CheckCircle size={17} />
                    Approve
                  </button>
                </div>
              )}

              {selectedRequest.status === "Approved" && (
                <button
                  type="button"
                  onClick={() =>
                    updateStatus(selectedRequest.id, "Fulfilled")
                  }
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
                >
                  <Package size={17} />
                  Mark as Fulfilled
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
