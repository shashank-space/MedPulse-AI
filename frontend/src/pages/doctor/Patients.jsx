import { useCallback, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Eye, MapPin, Phone, Users } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import SearchBar from "../../components/common/SearchBar";
import EmptyState from "../../components/common/EmptyState";
import useWorkflowSync from "../../hooks/useWorkflowSync";
import { getDoctorPatients } from "./doctorData";

export default function DoctorPatients() {
  const [patients, setPatients] = useState(getDoctorPatients);
  const [search, setSearch] = useState("");

  useWorkflowSync(
    useCallback(() => {
      setPatients(getDoctorPatients());
    }, [])
  );

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return patients.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.condition.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q)
    );
  }, [patients, search]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Clinical Roster"
        title="My Patients"
        description="View connected patients, active diagnoses, and clinical histories."
      />

      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search by name, condition, or city..."
        className="max-w-md"
      />

      {filtered.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No patients found"
          description="No patient records match your search."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((patient) => (
            <div key={patient.id} className="surface-card p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-600 to-cyan-600 font-display font-bold text-white">
                    {patient.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {patient.name}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {patient.age} yrs • {patient.gender} • Blood {patient.bloodGroup}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">
                  {patient.condition}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1">
                  <MapPin size={13} /> {patient.city}
                </span>
                <span className="flex items-center gap-1">
                  <Phone size={13} /> {patient.phone}
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5 dark:border-slate-800">
                <span className="text-xs text-slate-400">
                  Last Visit: {patient.lastVisit}
                </span>
                <Link
                  to={`/doctor/patient-details?id=${patient.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-600 hover:underline dark:text-teal-400"
                >
                  <Eye size={14} /> Open Chart
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
