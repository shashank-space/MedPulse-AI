import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import useLanguage from "../../hooks/useLanguage";

const faqItems = [
  {
    q: "What is MedPulse AI?",
    a: "MedPulse AI is a connected healthcare platform uniting citizens, pharmacies, primary health centres (PHCs), doctors, delivery partners, and administrators to improve medicine availability and care coordination.",
  },
  {
    q: "How do I access my role-specific dashboard?",
    a: "Click Register, choose your account role (Citizen, Pharmacy, Primary Health Centre, Doctor, Delivery Partner, or Administrator), and sign in via the Login page.",
  },
  {
    q: "How does Nearby Pharmacies work?",
    a: "The Nearby Pharmacies module uses your registered location or live browser geolocation together with the Geoapify Places API and Leaflet maps to discover pharmacies within 10 km.",
  },
  {
    q: "Is the frontend ready to connect to a backend server?",
    a: "Yes. Every resource under src/api and src/services is wired through Axios with JWT bearer interceptors and an environment toggle (VITE_USE_MOCK_API). Set VITE_USE_MOCK_API=false and point VITE_API_BASE_URL to your backend API.",
  },
  {
    q: "Does the AI Health Assistant replace a doctor?",
    a: "No. The AI Health Assistant provides general health and platform guidance only. Always consult a qualified doctor or pharmacist for diagnosis, prescriptions, or medical emergencies.",
  },
];

function FAQ() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="bg-slate-50 dark:bg-slate-950">
      <section className="bg-gradient-to-r from-teal-700 to-cyan-600 px-6 py-16 text-center text-white">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
          <HelpCircle size={28} />
        </div>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">
          {t("faqTitle")}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-teal-50 sm:text-base">
          Answers about MedPulse AI portals, medicine discovery, and backend connectivity.
        </p>
      </section>

      <section className="mx-auto max-w-3xl space-y-4 px-6 py-14">
        {faqItems.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.q} className="surface-card overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/40"
                aria-expanded={isOpen}
              >
                <span className="font-display font-semibold text-slate-900 dark:text-white">
                  {item.q}
                </span>
                <ChevronDown
                  size={19}
                  className={`shrink-0 text-teal-600 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-slate-100 bg-slate-50/70 px-6 py-4 text-sm leading-6 text-slate-600 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}

export default FAQ;
