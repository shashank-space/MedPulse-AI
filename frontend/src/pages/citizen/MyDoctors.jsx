
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import useWorkflowSync from "../../hooks/useWorkflowSync";
import Modal from "../../components/Modal";
import Toast from "../../components/common/Toast";
import { createDoctorAppointment } from "../../services/workflowHub";
import {
  Users,
  UserRound,
  Stethoscope,
  MapPin,
  BriefcaseMedical,
  Star,
  Search,
  Trash2,
  CalendarDays,
  ArrowRight,
  SearchX,
} from "lucide-react";

const STORAGE_KEY = "medpulse_connected_doctors";

export default function MyDoctors() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [bookingDoctor, setBookingDoctor] = useState(null);
  const [bookingForm, setBookingForm] = useState({ mode: "Video", date: new Date().toISOString().slice(0, 10), time: "11:00 AM", reason: "" });
  const [toast, setToast] = useState("");

  const loadDoctors = useCallback(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );
      setDoctors(Array.isArray(saved) ? saved : []);
    } catch {
      setDoctors([]);
    }
  }, []);

  useEffect(() => {
    loadDoctors();
  }, [loadDoctors]);

  useWorkflowSync(loadDoctors);

  const handleBookAppointment = (e) => {
    e.preventDefault();
    if (!bookingDoctor) return;
    createDoctorAppointment({
      patientName: user?.name || "Citizen Patient",
      doctorName: bookingDoctor.name,
      ...bookingForm,
    });
    setToast(`Appointment requested with ${bookingDoctor.name}.`);
    setBookingDoctor(null);
    setBookingForm({ mode: "Video", date: new Date().toISOString().slice(0, 10), time: "11:00 AM", reason: "" });
  };

  const disconnectDoctor = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to disconnect this doctor?"
    );

    if (!confirmed) return;

    const updated = doctors.filter((doctor) => doctor.id !== id);
    setDoctors(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const filteredDoctors = doctors.filter((doctor) =>
    [
      doctor.name,
      doctor.specialty,
      doctor.hospital,
      doctor.location,
    ].some((value) =>
      (value || "").toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-2">
              <Users size={20} />
              <span className="text-sm font-semibold">My Healthcare Network</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              My Doctors
            </h1>

            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              Manage the doctors you have connected with.
            </p>
          </div>

          <button
            onClick={() => navigate("/citizen/find-doctors")}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
          >
            <Search size={17} />
            Find More Doctors
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Connected Doctors
                </p>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                  {doctors.length}
                </h2>
              </div>
              <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                <Users size={22} />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Specialties Covered
                </p>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                  {new Set(doctors.map((doctor) => doctor.specialty)).size}
                </h2>
              </div>
              <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                <Stethoscope size={22} />
              </div>
            </div>
          </div>
        </div>

        {toast && <Toast message={toast} onClose={() => setToast("")} />}

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your connected doctors..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {filteredDoctors.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-12 text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
              <SearchX size={30} className="text-gray-400" />
            </div>

            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              {doctors.length === 0
                ? "You haven't connected with any doctors yet"
                : "No matching doctors found"}
            </h3>

            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 max-w-md mx-auto">
              {doctors.length === 0
                ? "Find a doctor based on your healthcare needs and connect with them to add them to your network."
                : "Try searching with a different name, specialty or location."}
            </p>

            {doctors.length === 0 && (
              <button
                onClick={() => navigate("/citizen/find-doctors")}
                className="inline-flex items-center gap-2 mt-5 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
              >
                Find Doctors
                <ArrowRight size={16} />
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredDoctors.map((doctor) => (
              <div
                key={doctor.id}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5"
              >
                <div className="flex items-start gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <UserRound size={28} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 dark:text-white">
                      {doctor.name}
                    </h3>
                    <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">
                      {doctor.specialty}
                    </p>
                    <div className="flex items-center gap-1 mt-2 text-amber-500 text-sm">
                      <Star size={14} fill="currentColor" />
                      {doctor.rating || "—"}
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mt-5 text-sm">
                  <p className="text-gray-600 dark:text-gray-300">
                    <BriefcaseMedical size={16} className="inline mr-2 text-gray-400" />
                    {doctor.qualification}
                  </p>

                  <p className="text-gray-600 dark:text-gray-300">
                    <Stethoscope size={16} className="inline mr-2 text-gray-400" />
                    {doctor.experience} years experience
                  </p>

                  <p className="text-gray-600 dark:text-gray-300">
                    <MapPin size={16} className="inline mr-2 text-gray-400" />
                    {doctor.hospital}, {doctor.location}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 mt-5 pt-4 border-t border-gray-100 dark:border-gray-800">
                  <span
                    className={`text-xs font-semibold ${
                      doctor.connectionStatus === "DECLINED"
                        ? "text-rose-600 dark:text-rose-400"
                        : doctor.connectionStatus === "PENDING"
                        ? "text-amber-600 dark:text-amber-400"
                        : "text-emerald-600 dark:text-emerald-400"
                    }`}
                  >
                    <span
                      className={`inline-block w-2 h-2 rounded-full mr-2 ${
                        doctor.connectionStatus === "DECLINED"
                          ? "bg-rose-500"
                          : doctor.connectionStatus === "PENDING"
                          ? "bg-amber-500"
                          : "bg-emerald-500"
                      }`}
                    />
                    {doctor.connectionStatus === "DECLINED"
                      ? "Declined"
                      : doctor.connectionStatus === "PENDING"
                      ? "Pending Doctor Approval"
                      : "Connected"}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setBookingDoctor(doctor)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-600 text-white hover:bg-teal-700 text-xs font-semibold"
                    >
                      <CalendarDays size={14} />
                      Book
                    </button>

                    <button
                      onClick={() => disconnectDoctor(doctor.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 text-xs font-semibold"
                    >
                      <Trash2 size={14} />
                      Disconnect
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <Modal
          isOpen={Boolean(bookingDoctor)}
          onClose={() => setBookingDoctor(null)}
          title={bookingDoctor ? `Book Consultation with ${bookingDoctor.name}` : "Book"}
        >
          <form onSubmit={handleBookAppointment} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <select
                value={bookingForm.mode}
                onChange={(e) => setBookingForm({ ...bookingForm, mode: e.target.value })}
                className="input-field"
              >
                <option value="Video">Video Consultation</option>
                <option value="Clinic">Clinic Visit</option>
              </select>
              <input
                type="date"
                value={bookingForm.date}
                onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                className="input-field"
                required
              />
            </div>
            <input
              placeholder="Preferred Time (e.g., 11:00 AM)"
              value={bookingForm.time}
              onChange={(e) => setBookingForm({ ...bookingForm, time: e.target.value })}
              className="input-field"
              required
            />
            <textarea
              rows={3}
              placeholder="Reason for visit or symptoms..."
              value={bookingForm.reason}
              onChange={(e) => setBookingForm({ ...bookingForm, reason: e.target.value })}
              className="input-field resize-none"
              required
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setBookingDoctor(null)} className="btn-secondary">
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                Confirm Booking
              </button>
            </div>
          </form>
        </Modal>
      </div>
    </div>
  );
}
