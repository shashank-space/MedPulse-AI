
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { createDoctorConnectionRequest } from "../../services/workflowHub";
import {
  Search,
  Stethoscope,
  MapPin,
  BriefcaseMedical,
  Star,
  UserRound,
  CheckCircle2,
  Plus,
  Users,
} from "lucide-react";

const STORAGE_KEY = "medpulse_connected_doctors";

const doctors = [
  {
    id: "DOC001",
    name: "Dr. Ananya Sharma",
    specialty: "General Physician",
    qualification: "MBBS, MD",
    experience: 8,
    hospital: "City Health Clinic",
    location: "Bhopal",
    rating: 4.8,
    available: true,
  },
  {
    id: "DOC002",
    name: "Dr. Rahul Verma",
    specialty: "Cardiologist",
    qualification: "MBBS, MD, DM",
    experience: 12,
    hospital: "Heart Care Centre",
    location: "Bhopal",
    rating: 4.9,
    available: true,
  },
  {
    id: "DOC003",
    name: "Dr. Priya Singh",
    specialty: "Dermatologist",
    qualification: "MBBS, MD Dermatology",
    experience: 6,
    hospital: "Skin Wellness Clinic",
    location: "Sehore",
    rating: 4.7,
    available: false,
  },
  {
    id: "DOC004",
    name: "Dr. Amit Patel",
    specialty: "Pediatrician",
    qualification: "MBBS, MD Pediatrics",
    experience: 10,
    hospital: "Children's Care Hospital",
    location: "Bhopal",
    rating: 4.8,
    available: true,
  },
  {
    id: "DOC005",
    name: "Dr. Neha Gupta",
    specialty: "Gynecologist",
    qualification: "MBBS, MS",
    experience: 9,
    hospital: "Women's Health Centre",
    location: "Ashta",
    rating: 4.6,
    available: true,
  },
  {
    id: "DOC006",
    name: "Dr. Vikram Joshi",
    specialty: "Orthopedic",
    qualification: "MBBS, MS Orthopedics",
    experience: 11,
    hospital: "Bone and Joint Clinic",
    location: "Bhopal",
    rating: 4.7,
    available: true,
  },
];

export default function FindDoctors() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("All");
  const [connectedDoctors, setConnectedDoctors] = useState([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );
      setConnectedDoctors(Array.isArray(saved) ? saved : []);
    } catch {
      setConnectedDoctors([]);
    }
  }, []);

  const specialties = [
    "All",
    ...new Set(doctors.map((doctor) => doctor.specialty)),
  ];

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      const matchesSearch = [
        doctor.name,
        doctor.specialty,
        doctor.hospital,
        doctor.location,
      ].some((value) =>
        value.toLowerCase().includes(search.toLowerCase())
      );

      const matchesSpecialty =
        specialty === "All" || doctor.specialty === specialty;

      return matchesSearch && matchesSpecialty;
    });
  }, [search, specialty]);

  const isConnected = (id) =>
    connectedDoctors.some((doctor) => doctor.id === id);

  const handleConnect = (doctor) => {
    if (isConnected(doctor.id)) return;

    const updated = [...connectedDoctors, { ...doctor, connectionStatus: "PENDING" }];

    setConnectedDoctors(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    createDoctorConnectionRequest({
      patientName: user?.name || "Citizen Patient",
      patientEmail: user?.email || "",
      city: user?.location?.city || doctor.location,
      doctorId: doctor.id,
      doctorName: doctor.name,
      note: `Connected via Find Doctors (${doctor.specialty}, ${doctor.hospital}).`,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-2">
              <Stethoscope size={20} />
              <span className="text-sm font-semibold">Healthcare Services</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Find Doctors
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              Discover doctors and connect with the right healthcare
              professional for your needs.
            </p>
          </div>

          <button
            onClick={() => navigate("/citizen/my-doctors")}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
          >
            <Users size={17} />
            My Doctors ({connectedDoctors.length})
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Available Doctors
                </p>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                  {doctors.length}
                </h2>
              </div>
              <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                <Stethoscope size={22} />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Connected Doctors
                </p>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                  {connectedDoctors.length}
                </h2>
              </div>
              <div className="p-3 rounded-xl bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                <Users size={22} />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Specialties
                </p>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                  {specialties.length - 1}
                </h2>
              </div>
              <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                <BriefcaseMedical size={22} />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4 sm:p-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative md:col-span-2">
              <Search
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search doctor, specialty, clinic or location..."
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <select
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            >
              {specialties.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All Specialties" : item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              Doctors Directory
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Showing {filteredDoctors.length} doctors
            </p>
          </div>
        </div>

        {filteredDoctors.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-12 text-center">
            <Search size={35} className="mx-auto text-gray-400 mb-3" />
            <h3 className="font-semibold text-gray-900 dark:text-white">
              No doctors found
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              Try changing your search or specialty filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredDoctors.map((doctor) => {
              const connected = isConnected(doctor.id);

              return (
                <div
                  key={doctor.id}
                  className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                        <UserRound size={28} />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 dark:text-white">
                          {doctor.name}
                        </h3>
                        <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">
                          {doctor.specialty}
                        </p>
                      </div>
                    </div>

                    <span className="flex items-center gap-1 text-sm font-semibold text-amber-500">
                      <Star size={15} fill="currentColor" />
                      {doctor.rating}
                    </span>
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

                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100 dark:border-gray-800">
                    <span className={`text-xs font-medium ${
                      doctor.available
                        ? "text-green-600 dark:text-green-400"
                        : "text-gray-500 dark:text-gray-400"
                    }`}>
                      {doctor.available ? "Available" : "Currently unavailable"}
                    </span>

                    <button
                      onClick={() => handleConnect(doctor)}
                      disabled={connected}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold ${
                        connected
                          ? "bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 cursor-default"
                          : "bg-blue-600 hover:bg-blue-700 text-white"
                      }`}
                    >
                      {connected ? (
                        <>
                          <CheckCircle2 size={16} />
                          Connected
                        </>
                      ) : (
                        <>
                          <Plus size={16} />
                          Connect
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
