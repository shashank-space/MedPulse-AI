
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import useWorkflowSync from "../../hooks/useWorkflowSync";
import {
  FileText,
  Upload,
  Search,
  CalendarDays,
  UserRound,
  Clock,
  CheckCircle2,
  AlertCircle,
  Eye,
  Trash2,
  X,
  FileImage,
  File,
  Plus,
  Pill,
  ShieldCheck,
  Download,
} from "lucide-react";

const STORAGE_KEY = "medpulse_demo_prescriptions";

function getToday() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const initialPrescriptions = [
  {
    id: "RX1001",
    title: "General Health Consultation",
    doctor: "Dr. Amit Sharma",
    date: "2026-10-12",
    fileName: "general_health_prescription.pdf",
    fileType: "application/pdf",
    notes: "Sample prescription record for demonstration.",
    status: "Verified",
    createdAt: "2026-10-12",
  },
  {
    id: "RX1002",
    title: "Seasonal Allergy Consultation",
    doctor: "Dr. Priya Verma",
    date: "2026-10-28",
    fileName: "allergy_prescription.jpg",
    fileType: "image/jpeg",
    notes: "Sample prescription record for demonstration.",
    status: "Pending",
    createdAt: "2026-10-28",
  },
  {
    id: "RX1003",
    title: "Routine Follow-up",
    doctor: "Dr. Rahul Mehta",
    date: "2026-11-05",
    fileName: "followup_prescription.pdf",
    fileType: "application/pdf",
    notes: "Sample prescription record for demonstration.",
    status: "Verified",
    createdAt: "2026-11-05",
  },
];

function loadPrescriptions() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved === null) {
      return initialPrescriptions;
    }

    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : initialPrescriptions;
  } catch {
    return initialPrescriptions;
  }
}

function formatDate(value) {
  if (!value) return "Not specified";

  return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function Prescriptions() {
  const [prescriptions, setPrescriptions] = useState(loadPrescriptions);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedPrescription, setSelectedPrescription] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    doctor: "",
    date: getToday(),
    notes: "",
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prescriptions));
  }, [prescriptions]);

  useWorkflowSync(
    useCallback(() => {
      setPrescriptions(loadPrescriptions());
    }, [])
  );

  const filteredPrescriptions = useMemo(() => {
    return prescriptions
      .filter((prescription) => {
        const query = search.toLowerCase();

        const matchesSearch =
          prescription.title.toLowerCase().includes(query) ||
          prescription.doctor.toLowerCase().includes(query) ||
          prescription.id.toLowerCase().includes(query) ||
          prescription.fileName.toLowerCase().includes(query);

        const matchesStatus =
          statusFilter === "All" || prescription.status === statusFilter;

        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [prescriptions, search, statusFilter]);

  const verifiedCount = prescriptions.filter(
    (item) => item.status === "Verified"
  ).length;

  const pendingCount = prescriptions.filter(
    (item) => item.status === "Pending"
  ).length;

  const updateForm = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    setFormError("");
    setSelectedFile(null);

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setFormError("Please select a PDF, JPG, PNG, or WEBP file.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setFormError("File size must be 5 MB or less.");
      event.target.value = "";
      return;
    }

    setSelectedFile(file);
  };

  const resetUploadForm = () => {
    setFormData({
      title: "",
      doctor: "",
      date: getToday(),
      notes: "",
    });
    setSelectedFile(null);
    setFormError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleUpload = (event) => {
    event.preventDefault();
    setFormError("");
    setSuccessMessage("");

    if (!formData.title.trim() || !formData.doctor.trim()) {
      setFormError("Please enter the prescription title and doctor's name.");
      return;
    }

    if (!selectedFile) {
      setFormError("Please select a prescription file.");
      return;
    }

    const newPrescription = {
      id: `RX${Date.now()}`,
      title: formData.title.trim(),
      doctor: formData.doctor.trim(),
      date: formData.date,
      fileName: selectedFile.name,
      fileType: selectedFile.type,
      notes: formData.notes.trim(),
      status: "Pending",
      createdAt: getToday(),
    };

    setPrescriptions((previous) => [newPrescription, ...previous]);
    setShowUploadModal(false);
    resetUploadForm();
    setSuccessMessage(
      "Prescription record added successfully. Demo status: Pending."
    );
  };

  const deletePrescription = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this prescription record?"
    );

    if (!confirmed) return;

    setPrescriptions((previous) =>
      previous.filter((item) => item.id !== id)
    );

    setSelectedPrescription(null);
    setSuccessMessage("Prescription record deleted.");
  };

  const getStatusStyle = (status) => {
    if (status === "Verified") {
      return "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400";
    }

    if (status === "Pending") {
      return "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400";
    }

    return "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400";
  };

  const getFileIcon = (fileType) => {
    return fileType?.startsWith("image/") ? FileImage : FileText;
  };

  return (
    <div className="space-y-7 pb-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400">
            <FileText size={17} />
            Health Records
          </div>

          <h1 className="text-2xl font-bold text-slate-800 dark:text-white md:text-3xl">
            My Prescriptions
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 md:text-base">
            Keep your prescription records organised in one place.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setSuccessMessage("");
            resetUploadForm();
            setShowUploadModal(true);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Prescription
        </button>
      </div>

      {/* Demo notice */}
      <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 dark:border-blue-500/20 dark:bg-blue-500/10">
        <ShieldCheck
          size={21}
          className="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400"
        />
        <div>
          <h2 className="text-sm font-semibold text-blue-800 dark:text-blue-300">
            Frontend Demonstration
          </h2>
          <p className="mt-1 text-sm leading-6 text-blue-700 dark:text-blue-200/80">
            Prescription records and filenames are stored in this browser
            only. The actual files are not uploaded or saved. Verification
            statuses are sample values and are not reviewed by a healthcare
            professional.
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Total Records
            </p>
            <FileText size={21} className="text-blue-500" />
          </div>
          <h3 className="mt-3 text-2xl font-bold text-slate-800 dark:text-white">
            {prescriptions.length}
          </h3>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Verified (Demo)
            </p>
            <CheckCircle2 size={21} className="text-green-500" />
          </div>
          <h3 className="mt-3 text-2xl font-bold text-slate-800 dark:text-white">
            {verifiedCount}
          </h3>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Pending (Demo)
            </p>
            <Clock size={21} className="text-amber-500" />
          </div>
          <h3 className="mt-3 text-2xl font-bold text-slate-800 dark:text-white">
            {pendingCount}
          </h3>
        </div>
      </div>

      {/* Success message */}
      {successMessage && (
        <div className="flex items-start justify-between gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700 dark:border-green-500/20 dark:bg-green-500/10 dark:text-green-400">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={18} />
            {successMessage}
          </div>
          <button
            type="button"
            onClick={() => setSuccessMessage("")}
            aria-label="Dismiss message"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* Search and filter */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title, doctor, ID or filename..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-600 dark:bg-slate-900 dark:text-white dark:focus:ring-blue-500/20"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
          >
            <option value="All">All Statuses</option>
            <option value="Verified">Verified (Demo)</option>
            <option value="Pending">Pending (Demo)</option>
          </select>
        </div>
      </div>

      {/* Prescription history */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">
            Prescription History
          </h2>
          <span className="text-sm text-slate-500 dark:text-slate-400">
            {filteredPrescriptions.length} records
          </span>
        </div>

        {filteredPrescriptions.length > 0 ? (
          <div className="space-y-4">
            {filteredPrescriptions.map((prescription) => {
              const FileIcon = getFileIcon(prescription.fileType);

              return (
                <div
                  key={prescription.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:shadow-md dark:border-slate-700 dark:bg-slate-800"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="flex min-w-0 items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                        <FileIcon size={23} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-bold text-slate-800 dark:text-white">
                          {prescription.title}
                        </h3>

                        <p className="mt-1 text-xs text-slate-400">
                          ID: {prescription.id}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
                          <span className="flex items-center gap-1.5">
                            <UserRound size={15} />
                            {prescription.doctor}
                          </span>

                          <span className="flex items-center gap-1.5">
                            <CalendarDays size={15} />
                            {formatDate(prescription.date)}
                          </span>
                        </div>

                        <p className="mt-2 max-w-md truncate text-xs text-slate-400">
                          File: {prescription.fileName}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`w-fit shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(
                        prescription.status
                      )}`}
                    >
                      {prescription.status} (Demo)
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4 dark:border-slate-700">
                    <button
                      type="button"
                      onClick={() => setSelectedPrescription(prescription)}
                      className="inline-flex items-center gap-2 rounded-lg border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50 dark:border-blue-500/30 dark:text-blue-400 dark:hover:bg-blue-500/10"
                    >
                      <Eye size={16} />
                      View Details
                    </button>

                    <button
                      type="button"
                      onClick={() => deletePrescription(prescription.id)}
                      className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 dark:border-red-500/30 dark:text-red-400 dark:hover:bg-red-500/10"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center dark:border-slate-600 dark:bg-slate-800">
            <FileText size={36} className="mx-auto text-slate-400" />
            <h3 className="mt-4 font-semibold text-slate-800 dark:text-white">
              No prescriptions found
            </h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Try changing your search or add a new prescription record.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setStatusFilter("All");
              }}
              className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Upload modal */}
      {showUploadModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setShowUploadModal(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="upload-prescription-title"
            className="my-auto w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="upload-prescription-title"
                  className="text-xl font-bold text-slate-800 dark:text-white"
                >
                  Add Prescription
                </h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Enter prescription details and select a sample file.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowUploadModal(false)}
                aria-label="Close upload form"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleUpload} className="mt-6 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Prescription Title *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={updateForm}
                  placeholder="e.g. General Health Consultation"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Doctor's Name *
                </label>
                <input
                  type="text"
                  name="doctor"
                  value={formData.doctor}
                  onChange={updateForm}
                  placeholder="Enter doctor's name"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Prescription Date *
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={updateForm}
                  max={getToday()}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Notes (Optional)
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={updateForm}
                  rows={3}
                  placeholder="Add a short note..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Prescription File *
                </label>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp"
                  onChange={handleFileChange}
                  className="hidden"
                  id="prescription-file"
                />

                <label
                  htmlFor="prescription-file"
                  className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center transition hover:border-blue-400 hover:bg-blue-50/50 dark:border-slate-600 dark:bg-slate-900 dark:hover:bg-blue-500/5"
                >
                  <Upload size={25} className="text-blue-500" />
                  <span className="mt-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
                    {selectedFile ? selectedFile.name : "Choose a file"}
                  </span>
                  <span className="mt-1 text-xs text-slate-400">
                    PDF, JPG, PNG or WEBP · Maximum 5 MB
                  </span>
                </label>
              </div>

              {formError && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400">
                  {formError}
                </p>
              )}

              <div className="rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800 dark:bg-amber-500/10 dark:text-amber-200">
                Demo only: the selected file is not uploaded or saved. Only
                its filename and the form details are stored in this browser.
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setShowUploadModal(false);
                    resetUploadForm();
                  }}
                  className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  <Upload size={17} />
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Prescription details modal */}
      {selectedPrescription && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedPrescription(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="prescription-details-title"
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400">
                  Prescription Details
                </span>
                <h2
                  id="prescription-details-title"
                  className="mt-2 text-xl font-bold text-slate-800 dark:text-white"
                >
                  {selectedPrescription.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedPrescription(null)}
                aria-label="Close details"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                <X size={21} />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-slate-500 dark:text-slate-400">
                  Record ID
                </span>
                <span className="font-medium text-slate-800 dark:text-white">
                  {selectedPrescription.id}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-slate-500 dark:text-slate-400">
                  Doctor
                </span>
                <span className="text-right font-medium text-slate-800 dark:text-white">
                  {selectedPrescription.doctor}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-slate-500 dark:text-slate-400">
                  Date
                </span>
                <span className="font-medium text-slate-800 dark:text-white">
                  {formatDate(selectedPrescription.date)}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-slate-500 dark:text-slate-400">
                  Status
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                    selectedPrescription.status
                  )}`}
                >
                  {selectedPrescription.status} (Demo)
                </span>
              </div>

              <div className="border-t border-slate-100 pt-4 dark:border-slate-700">
                <p className="mb-2 text-slate-500 dark:text-slate-400">
                  File name
                </p>
                <p className="break-all font-medium text-slate-800 dark:text-white">
                  {selectedPrescription.fileName}
                </p>
              </div>

              {selectedPrescription.notes && (
                <div>
                  <p className="mb-2 text-slate-500 dark:text-slate-400">
                    Notes
                  </p>
                  <p className="leading-6 text-slate-700 dark:text-slate-300">
                    {selectedPrescription.notes}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-5 rounded-xl bg-slate-50 p-4 text-xs leading-5 text-slate-500 dark:bg-slate-900 dark:text-slate-400">
              The original file is not available to preview or download
              because this demo stores only its filename.
            </div>

            <button
              type="button"
              onClick={() => setSelectedPrescription(null)}
              className="mt-6 w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Prescriptions;
