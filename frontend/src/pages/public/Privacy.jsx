import { ShieldCheck } from "lucide-react";
import useLanguage from "../../hooks/useLanguage";

const sections = [
  {
    title: "1. Information We Collect",
    body: "MedPulse AI stores account registration details (name, email, role, and location coordinates) along with user-entered prescriptions, reminders, and inventory records. In demo mode, this information remains in your browser's localStorage.",
  },
  {
    title: "2. Location & Pharmacy Discovery",
    body: "Location data is used solely to discover nearby pharmacies, primary health centres, and coordinate medicine deliveries. Browser geolocation is optional and requires your explicit permission.",
  },
  {
    title: "3. Medical Disclaimer & Data Security",
    body: "AI chatbot responses and recommendation cards are informational and do not constitute clinical advice. When connected to a backend API, all authenticated requests transmit bearer tokens over HTTPS.",
  },
  {
    title: "4. Your Controls",
    body: "You can update your profile, notification preferences, or clear demo data at any time through your Settings or Profile pages.",
  },
];

function Privacy() {
  const { t } = useLanguage();
  return (
    <div className="bg-slate-50 dark:bg-slate-950">
      <section className="bg-gradient-to-r from-teal-700 to-cyan-600 px-6 py-16 text-center text-white">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
          <ShieldCheck size={28} />
        </div>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">
          {t("privacyTitle")}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-teal-50">
          Last updated: December 2026 • MedPulse AI Healthcare Platform
        </p>
      </section>

      <section className="mx-auto max-w-3xl space-y-5 px-6 py-14">
        {sections.map((sec) => (
          <div key={sec.title} className="surface-card p-6">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {sec.title}
            </h2>
            <p className="mt-2.5 text-sm leading-7 text-slate-600 dark:text-slate-300">
              {sec.body}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Privacy;
