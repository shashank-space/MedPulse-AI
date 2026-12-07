
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Users,
  UserRound,
  UserCheck,
  UserX,
  Filter,
  Eye,
  X,
  Save,
  CalendarDays,
  Phone,
  MapPin,
  ClipboardList,
} from "lucide-react";

const initialPatients = [
  {
    id: 1,
    patientId: "PAT-2026-001",
    name: "Rahul Sharma",
    age: 32,
    gender: "Male",
    phone: "9876543210",
    bloodGroup: "B+",
    address: "Ashta, Sehore",
    registeredOn: "2026-10-12",
    status: "Active",
    condition: "General check-up",
  },
  {
    id: 2,
    patientId: "PAT-2026-002",
    name: "Priya Verma",
    age: 27,
    gender: "Female",
    phone: "9876543211",
    bloodGroup: "O+",
    address: "Ashta, Sehore",
    registeredOn: "2026-10-18",
    status: "Active",
    condition: "Iron deficiency",
  },
  {
    id: 3,
    patientId: "PAT-2026-003",
    name: "Amit Patel",
    age: 45,
    gender: "Male",
    phone: "9876543212",
    bloodGroup: "A+",
    address: "Sehore, Madhya Pradesh",
    registeredOn: "2026-09-25",
    status: "Active",
    condition: "Blood pressure monitoring",
  },
  {
    id: 4,
    patientId: "PAT-2026-004",
    name: "Sneha Gupta",
    age: 21,
    gender: "Female",
    phone: "9876543213",
    bloodGroup: "AB+",
    address: "Ashta, Sehore",
    registeredOn: "2026-11-02",
    status: "Inactive",
    condition: "Seasonal allergy",
  },
  {
    id: 5,
    patientId: "PAT-2026-005",
    name: "Vikram Singh",
    age: 58,
    gender: "Male",
    phone: "9876543214",
    bloodGroup: "O-",
    address: "Bhopal, Madhya Pradesh",
    registeredOn: "2026-11-10",
    status: "Active",
    condition: "Diabetes monitoring",
  },
];

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder:text-gray-400 dark:focus:ring-blue-900";

const labelClass =
  "mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300";

const statusStyles = {
  Active:
    "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
  Inactive:
    "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300",
};

export default function Patients() {
  const [patients, setPatients] = useState(() => {
    try {
      const saved = localStorage.getItem("medpulse_phc_patients");
      return saved ? JSON.parse(saved) : initialPatients;
    } catch {
      return initialPatients;
    }
  });

  const [search, setSearch] = useState("");
  const [genderFilter, setGenderFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);

  const emptyForm = {
    name: "",
    age: "",
    gender: "Male",
    phone: "",
    bloodGroup: "",
    address: "",
    condition: "",
  };

  const [form, setForm] = useState(emptyForm);

  const savePatients = (updated) => {
    setPatients(updated);
    localStorage.setItem(
      "medpulse_phc_patients",
      JSON.stringify(updated)
    );
  };

  const stats = useMemo(
    () => ({
      total: patients.length,
      active: patients.filter((p) => p.status === "Active").length,
      inactive: patients.filter((p) => p.status === "Inactive").length,
      female: patients.filter((p) => p.gender === "Female").length,
    }),
    [patients]
  );

  const filteredPatients = useMemo(() => {
    return patients.filter((patient) => {
      const searchValue = search.toLowerCase();

      const searchMatch =
        patient.name.toLowerCase().includes(searchValue) ||
        patient.patientId.toLowerCase().includes(searchValue) ||
        patient.phone.includes(searchValue);

      const genderMatch =
        genderFilter === "All" || patient.gender === genderFilter;

      const statusMatch =
        statusFilter === "All" || patient.status === statusFilter;

      return searchMatch && genderMatch && statusMatch;
    });
  }, [patients, search, genderFilter, statusFilter]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const age = Number(form.age);

    if (
      !form.name.trim() ||
      !Number.isInteger(age) ||
      age < 0 ||
      age > 120 ||
      !/^\d{10}$/.test(form.phone) ||
      !form.address.trim()
    ) {
      alert("Please enter valid patient details. Phone number must contain 10 digits.");
      return;
    }

    const newPatient = {
      ...form,
      id: Date.now(),
      patientId: `PAT-${new Date().getFullYear()}-${String(
        patients.length + 1
      ).padStart(3, "0")}`,
      age,
      registeredOn: new Date().toISOString().split("T")[0],
      status: "Active",
    };

    savePatients([newPatient, ...patients]);
    setShowModal(false);
    setForm(emptyForm);
  };

  const toggleStatus = (patient) => {
    const updated = patients.map((item) =>
      item.id === patient.id
        ? {
            ...item,
            status: item.status === "Active" ? "Inactive" : "Active",
          }
        : item
    );

    savePatients(updated);

    setSelectedPatient((current) =>
      current?.id === patient.id
        ? {
            ...current,
            status: current.status === "Active" ? "Inactive" : "Active",
          }
        : current
    );
  };

  const resetFilters = () => {
    setSearch("");
    setGenderFilter("All");
    setStatusFilter("All");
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
      title: "Total Patients",
      value: stats.total,
      icon: Users,
      color:
        "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300",
    },
    {
      title: "Active Patients",
      value: stats.active,
      icon: UserCheck,
      color:
        "bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-300",
    },
    {
      title: "Inactive Patients",
      value: stats.inactive,
      icon: UserX,
      color:
        "bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-300",
    },
    {
      title: "Female Patients",
      value: stats.female,
      icon: UserRound,
      color:
        "bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-300",
    },
  ];

  return (
    <div className="space-y-7">
      {/* Header */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
            Patient Management
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Register patients and manage their basic health records.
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
          Add Patient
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
              placeholder="Search name, patient ID or phone..."
              className={`${inputClass} pl-10`}
            />
          </div>

          <select
            value={genderFilter}
            onChange={(e) => setGenderFilter(e.target.value)}
            className={inputClass}
          >
            <option value="All">All Genders</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={inputClass}
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing{" "}
            <span className="font-semibold text-gray-800 dark:text-white">
              {filteredPatients.length}
            </span>{" "}
            patients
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

      {/* Patient Records */}
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-gray-700">
          <div>
            <h2 className="font-semibold text-gray-900 dark:text-white">
              Patient Records
            </h2>

            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Registered patients at this healthcare centre.
            </p>
          </div>

          <Users size={22} className="text-blue-600 dark:text-blue-400" />
        </div>

        {filteredPatients.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <Users
              size={40}
              className="mx-auto text-gray-300 dark:text-gray-600"
            />

            <h3 className="mt-4 font-semibold text-gray-800 dark:text-white">
              No patients found
            </h3>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-xs uppercase text-gray-500 dark:border-gray-700 dark:bg-gray-700/40 dark:text-gray-400">
                  <th className="px-5 py-4 font-semibold">Patient</th>
                  <th className="px-4 py-4 font-semibold">Patient ID</th>
                  <th className="px-4 py-4 font-semibold">Age / Gender</th>
                  <th className="px-4 py-4 font-semibold">Phone</th>
                  <th className="px-4 py-4 font-semibold">Registered</th>
                  <th className="px-4 py-4 font-semibold">Status</th>
                  <th className="px-4 py-4 font-semibold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {filteredPatients.map((patient) => (
                  <tr
                    key={patient.id}
                    className="transition hover:bg-gray-50/70 dark:hover:bg-gray-700/20"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
                          {patient.name
                            .split(" ")
                            .map((part) => part[0])
                            .slice(0, 2)
                            .join("")
                            .toUpperCase()}
                        </div>

                        <div>
                          <p className="font-semibold text-gray-800 dark:text-white">
                            {patient.name}
                          </p>
                          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                            {patient.bloodGroup || "Blood group not recorded"}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 font-medium text-blue-600 dark:text-blue-400">
                      {patient.patientId}
                    </td>

                    <td className="px-4 py-4 text-gray-600 dark:text-gray-300">
                      {patient.age} years / {patient.gender}
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 text-gray-600 dark:text-gray-300">
                      {patient.phone}
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 text-gray-600 dark:text-gray-300">
                      {formatDate(patient.registeredOn)}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[patient.status]}`}
                      >
                        {patient.status}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <button
                        type="button"
                        onClick={() => setSelectedPatient(patient)}
                        title="View patient details"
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

      {/* Add Patient Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/60 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-gray-200 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-800">
            <div className="flex items-center justify-between border-b border-gray-200 p-5 dark:border-gray-700">
              <div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                  Register New Patient
                </h2>

                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Enter the patient's basic information.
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
                <label className={labelClass}>Full Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className={inputClass}
                  placeholder="Enter patient's full name"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Age</label>
                  <input
                    required
                    type="number"
                    min="0"
                    max="120"
                    step="1"
                    value={form.age}
                    onChange={(e) =>
                      setForm({ ...form, age: e.target.value })
                    }
                    className={inputClass}
                    placeholder="Enter age"
                  />
                </div>

                <div>
                  <label className={labelClass}>Gender</label>
                  <select
                    value={form.gender}
                    onChange={(e) =>
                      setForm({ ...form, gender: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Phone Number</label>
                  <input
                    required
                    type="tel"
                    maxLength="10"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        phone: e.target.value.replace(/\D/g, "").slice(0, 10),
                      })
                    }
                    className={inputClass}
                    placeholder="10-digit mobile number"
                  />
                </div>

                <div>
                  <label className={labelClass}>Blood Group</label>
                  <select
                    value={form.bloodGroup}
                    onChange={(e) =>
                      setForm({ ...form, bloodGroup: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option value="">Not recorded</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClass}>Address</label>
                <input
                  required
                  value={form.address}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                  className={inputClass}
                  placeholder="Enter patient's address"
                />
              </div>

              <div>
                <label className={labelClass}>
                  Health Condition / Visit Reason
                </label>
                <textarea
                  rows="3"
                  value={form.condition}
                  onChange={(e) =>
                    setForm({ ...form, condition: e.target.value })
                  }
                  className={inputClass}
                  placeholder="Enter a brief reason for registration (optional)"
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
                  Register Patient
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Patient Details Modal */}
      {selectedPatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/60 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-gray-200 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-800">
            <div className="flex items-center justify-between border-b border-gray-200 p-5 dark:border-gray-700">
              <div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                  Patient Details
                </h2>

                <p className="mt-1 text-xs text-blue-600 dark:text-blue-400">
                  {selectedPatient.patientId}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedPatient(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-lg font-bold text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
                  {selectedPatient.name
                    .split(" ")
                    .map((part) => part[0])
                    .slice(0, 2)
                    .join("")
                    .toUpperCase()}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    {selectedPatient.name}
                  </h3>

                  <span
                    className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[selectedPatient.status]}`}
                  >
                    {selectedPatient.status}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  ["Age", `${selectedPatient.age} years`],
                  ["Gender", selectedPatient.gender],
                  ["Blood Group", selectedPatient.bloodGroup || "Not recorded"],
                  ["Phone", selectedPatient.phone],
                  ["Registered On", formatDate(selectedPatient.registeredOn)],
                  ["Address", selectedPatient.address],
                ].map(([label, value]) => (
                  <div key={label} className="min-w-0">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {label}
                    </p>

                    <p className="mt-1 break-words text-sm font-medium text-gray-800 dark:text-white">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-gray-50 p-4 dark:bg-gray-700/50">
                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                  <ClipboardList size={16} />
                  <p className="text-xs font-medium">
                    Health Condition / Visit Reason
                  </p>
                </div>

                <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">
                  {selectedPatient.condition || "No information recorded."}
                </p>
              </div>

              <button
                type="button"
                onClick={() => toggleStatus(selectedPatient)}
                className={`w-full rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  selectedPatient.status === "Active"
                    ? "border border-red-200 text-red-600 hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-900/20"
                    : "bg-green-600 text-white hover:bg-green-700"
                }`}
              >
                {selectedPatient.status === "Active"
                  ? "Mark as Inactive"
                  : "Reactivate Patient"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
