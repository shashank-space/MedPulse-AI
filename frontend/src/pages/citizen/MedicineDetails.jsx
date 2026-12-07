import { useParams, Link } from "react-router-dom";
import { ArrowLeft, MapPin, PackageCheck, Pill, ShieldCheck } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";

const CATALOG = [
  { id: "1", name: "Paracetamol", strength: "500 mg", category: "Pain Relief", price: 15, manufacturer: "Generic Pharma", stock: 240, description: "Used for temporary relief of mild to moderate pain and fever.", dosage: "1 tablet every 6-8 hours after food (max 4/day)." },
  { id: "2", name: "Amoxicillin", strength: "500 mg", category: "Antibiotic", price: 45, manufacturer: "HealthCare Labs", stock: 120, description: "Prescription antibiotic for bacterial infections.", dosage: "As directed by a qualified physician." },
  { id: "3", name: "Cetirizine", strength: "10 mg", category: "Allergy", price: 20, manufacturer: "MediLife", stock: 185, description: "Relieves allergy symptoms such as sneezing and itching.", dosage: "1 tablet once daily in the evening." },
  { id: "4", name: "Vitamin C", strength: "500 mg", category: "Vitamins", price: 60, manufacturer: "NutriCare", stock: 310, description: "Supports immune function and antioxidant protection.", dosage: "1 chewable tablet daily." },
];

export default function MedicineDetails() {
  const { id } = useParams();
  const med = CATALOG.find((m) => m.id === id) || CATALOG[0];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Medicine Monograph"
        title={`${med.name} (${med.strength})`}
        description={`${med.category} • Manufactured by ${med.manufacturer}`}
        actions={
          <Link to="/citizen/medicine-search" className="btn-secondary">
            <ArrowLeft size={16} /> Back to Search
          </Link>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="surface-card space-y-4 p-6 lg:col-span-2">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-teal-50 p-3 text-teal-600 dark:bg-teal-950/60 dark:text-teal-300">
              <Pill size={24} />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Overview &amp; Usage
              </h2>
              <p className="text-xs text-slate-500">General medicine reference</p>
            </div>
          </div>

          <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
            {med.description}
          </p>

          <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
            <p className="text-xs font-bold uppercase text-slate-500">Typical Guidance</p>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{med.dosage}</p>
          </div>

          <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
            <ShieldCheck size={16} className="shrink-0" />
            <span>Always verify dosage with your doctor or pharmacist before taking any medication.</span>
          </div>
        </div>

        <div className="surface-card space-y-4 p-6">
          <p className="text-xs font-bold uppercase text-slate-400">Indicative MRP</p>
          <p className="font-display text-3xl font-bold text-teal-600 dark:text-teal-400">
            ₹{med.price}
          </p>
          <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <p className="flex items-center gap-2">
              <PackageCheck size={16} className="text-emerald-600" />
              Network Stock: {med.stock} units
            </p>
            <p className="flex items-center gap-2">
              <MapPin size={16} className="text-sky-600" />
              Available at 6 nearby pharmacies
            </p>
          </div>
          <Link to="/citizen/medicine-requests" className="btn-primary w-full">
            Request Delivery / Pickup
          </Link>
        </div>
      </div>
    </div>
  );
}
