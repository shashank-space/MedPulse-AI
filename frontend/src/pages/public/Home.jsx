import { Link } from "react-router-dom";
import {
  ArrowRight,
  Brain,
  Building2,
  CheckCircle2,
  FileText,
  HeartPulse,
  MapPin,
  Pill,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Truck,
  Users,
} from "lucide-react";
import useLanguage from "../../hooks/useLanguage";

const roles = [
  {
    icon: Users,
    title: "Citizens & Patients",
    description:
      "Search real-time medicine stock, locate nearby pharmacies on maps, set dosage reminders, and chat with the AI health assistant.",
    badge: "Patient Care",
    accent: "bg-teal-50 text-teal-600 dark:bg-teal-950/60 dark:text-teal-300",
  },
  {
    icon: Pill,
    title: "Pharmacies",
    description:
      "Track batch expiry dates, manage inventory levels, fulfill stock transfers, and monitor local medicine demand.",
    badge: "Retail Supply",
    accent: "bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-300",
  },
  {
    icon: Building2,
    title: "Primary Health Centres",
    description:
      "Coordinate community patient records, request essential medicine restocks, and oversee regional health outreach.",
    badge: "Public Health",
    accent: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300",
  },
  {
    icon: Stethoscope,
    title: "Doctors & Clinicians",
    description:
      "Manage patient appointments, review connection requests, issue digital e-prescriptions, and configure weekly schedules.",
    badge: "Clinical Care",
    accent: "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300",
  },
  {
    icon: Truck,
    title: "Delivery Partners",
    description:
      "Coordinate urgent medicine dispatches between pharmacies, PHCs, and homebound patients with live status tracking.",
    badge: "Last-Mile Logistics",
    accent: "bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-300",
  },
  {
    icon: ShieldCheck,
    title: "Health Administrators",
    description:
      "Monitor network-wide stock shortages, AI demand forecasts, pharmacy verifications, and platform analytics.",
    badge: "Governance & AI",
    accent: "bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-300",
  },
];

const highlights = [
  {
    icon: MapPin,
    title: "Live Geo-Pharmacy Discovery",
    description:
      "Powered by interactive mapping to locate verified pharmacies within 10 km of your city or GPS coordinates.",
  },
  {
    icon: Brain,
    title: "AI Health & Shortage Intelligence",
    description:
      "Multilingual AI assistant for general medicine guidance alongside predictive demand & shortage insights.",
  },
  {
    icon: FileText,
    title: "Unified Digital Prescriptions",
    description:
      "Seamless digital prescription storage, reminders, and doctor-patient coordination in English, Hindi, and Tamil.",
  },
];

function Home() {
  const { t } = useLanguage();

  return (
    <div className="overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative border-b border-slate-200/70 bg-gradient-to-b from-teal-50/70 via-white to-slate-50 px-6 py-16 dark:border-slate-800/80 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 md:py-24">
        <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-teal-400/15 blur-3xl dark:bg-teal-500/10" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-400/15 blur-3xl dark:bg-cyan-500/10" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 dark:border-teal-800 dark:bg-teal-950/70 dark:text-teal-300">
              <Sparkles size={14} />
              {t("heroBadge")}
            </span>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
              {t("welcome")}{" "}
              <span className="bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">
                {t("heroHeadlineAccent")}
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg">
              {t("tagline")}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link to="/register" className="btn-primary px-7 py-3.5 text-base shadow-glow">
                {t("getStartedFree")}
                <ArrowRight size={18} />
              </Link>

              <Link to="/login" className="btn-secondary px-7 py-3.5 text-base">
                {t("login")}
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-teal-600 dark:text-teal-400" />
                6 Role-Based Portals
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-teal-600 dark:text-teal-400" />
                English, हिन्दी &amp; தமிழ்
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-teal-600 dark:text-teal-400" />
                Live Pharmacy Mapping
              </span>
            </div>
          </div>

          {/* RIGHT HERO LIVE SYSTEM PREVIEW CARD */}
          <div className="lg:col-span-5">
            <div className="surface-card relative overflow-hidden p-6 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-600 to-cyan-600 text-white">
                    <HeartPulse size={20} />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      MedPulse Live Network
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Real-time availability snapshot
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  Operational
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/70">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Tracked Medicines
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                    2,480+
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/70">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Partner Nodes
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-teal-600 dark:text-teal-400">
                    140+
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-2.5">
                {[
                  { name: "Paracetamol 500mg", place: "City Care Pharmacy • 0.8 km", status: "In Stock" },
                  { name: "Amoxicillin 500mg", place: "Sehore PHC Dispensary • 1.4 km", status: "In Stock" },
                  { name: "Insulin Glargine", place: "Apollo MedCentre • 2.1 km", status: "Low Stock" },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between rounded-xl border border-slate-100 px-3.5 py-2.5 dark:border-slate-800"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-800 dark:text-white">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {item.place}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        item.status === "In Stock"
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                          : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE CAPABILITIES */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="surface-card p-6 transition hover:-translate-y-0.5 hover:border-teal-300 dark:hover:border-teal-700"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-600 to-cyan-600 text-white shadow-sm">
                  <Icon size={22} />
                </div>
                <h2 className="mt-5 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* UNIFIED ROLE ECOSYSTEM */}
      <section className="border-y border-slate-200/70 bg-white px-6 py-16 dark:border-slate-800/80 dark:bg-slate-900/50 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-teal-600 dark:text-teal-400">
              {t("ecosystemEyebrow")}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
              {t("ecosystemHeading")}
            </h2>
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 sm:text-base">
              {t("ecosystemSubtext")}
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {roles.map((role) => {
              const Icon = role.icon;
              return (
                <div
                  key={role.title}
                  className="surface-card flex flex-col p-6 transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl ${role.accent}`}
                    >
                      <Icon size={22} />
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {role.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {role.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
                    {role.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-teal-700 via-teal-600 to-cyan-600 px-8 py-14 text-center text-white shadow-xl md:px-14">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            {t("ctaHeading")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-teal-50 sm:text-base">
            {t("ctaSubtext")}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3 text-sm font-bold text-teal-700 shadow-sm transition hover:bg-teal-50"
            >
              {t("createAccount")}
              <ArrowRight size={17} />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              {t("viewAllServices")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
