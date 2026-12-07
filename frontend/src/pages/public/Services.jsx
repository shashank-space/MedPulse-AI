import {
  Search,
  BrainCircuit,
  MapPin,
  FileText,
  Bell,
  MessageCircle,
  Pill,
  Package,
  Users,
  Truck,
  BarChart3,
  ArrowRight,
  Stethoscope,
} from "lucide-react";
import { Link } from "react-router-dom";
import useLanguage from "../../hooks/useLanguage";

const citizenServices = [
  {
    icon: Search,
    title: "Medicine Search",
    description:
      "Search for medicines and explore their availability through pharmacy resources.",
    to: "/citizen/medicine-search",
  },
  {
    icon: BrainCircuit,
    title: "AI Recommendations",
    description:
      "Explore AI-assisted medicine information and alternatives. Consult clinicians for medical decisions.",
    to: "/citizen/recommendations",
  },
  {
    icon: MapPin,
    title: "Nearby Pharmacies",
    description:
      "Discover nearby pharmacies on interactive maps and check distance and contact info.",
    to: "/citizen/pharmacies",
  },
  {
    icon: FileText,
    title: "Digital Prescriptions",
    description:
      "Upload, organize, and view your digital prescription records securely.",
    to: "/citizen/prescriptions",
  },
  {
    icon: Bell,
    title: "Medicine Reminders",
    description:
      "Manage daily dosage schedules and receive timely reminder alerts.",
    to: "/citizen/reminders",
  },
  {
    icon: MessageCircle,
    title: "AI Healthcare Chatbot",
    description:
      "Interact with a multilingual healthcare assistant for general guidance.",
    to: "/citizen/chatbot",
  },
];

const providerServices = [
  {
    icon: Pill,
    title: "Pharmacy Management",
    description:
      "Manage medicine details, stock levels, batch expiry, and inventory records.",
    to: "/pharmacy/dashboard",
  },
  {
    icon: Package,
    title: "Inventory Coordination",
    description:
      "Monitor medicine stock and coordinate transfers between healthcare facilities.",
    to: "/pharmacy/inventory",
  },
  {
    icon: Users,
    title: "PHC Patient Management",
    description:
      "Maintain patient information and support primary health centre coordination.",
    to: "/phc/patients",
  },
  {
    icon: Stethoscope,
    title: "Doctor Consultations",
    description:
      "Manage patient appointments, connection requests, schedules, and e-prescriptions.",
    to: "/doctor/appointments",
  },
  {
    icon: Truck,
    title: "Medicine Deliveries",
    description:
      "Track assigned last-mile deliveries, pickup routes, and completion confirmations.",
    to: "/delivery/assigned-deliveries",
  },
  {
    icon: BarChart3,
    title: "Reports & AI Insights",
    description:
      "View network analytics, shortage alerts, and AI demand forecasts.",
    to: "/admin/analytics",
  },
];

function ServiceCard({ service }) {
  const Icon = service.icon;

  return (
    <Link
      to={service.to}
      className="surface-card group flex h-full flex-col p-6 transition duration-300 hover:-translate-y-1 hover:border-teal-400 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-teal-500 dark:hover:border-teal-600"
    >
      <div className="flex items-center justify-between">
        <div className="inline-flex rounded-2xl bg-teal-50 p-3 text-teal-600 transition duration-300 group-hover:bg-gradient-to-br group-hover:from-teal-600 group-hover:to-cyan-600 group-hover:text-white dark:bg-teal-950/60 dark:text-teal-300">
          <Icon size={24} />
        </div>

        <ArrowRight
          size={19}
          className="text-slate-400 transition duration-300 group-hover:translate-x-1 group-hover:text-teal-600 dark:group-hover:text-teal-400"
        />
      </div>

      <h3 className="mt-5 font-display text-lg font-semibold text-slate-900 dark:text-white">
        {service.title}
      </h3>

      <p className="mt-2.5 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-400">
        {service.description}
      </p>

      <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-teal-600 dark:text-teal-400">
        Explore Service
        <ArrowRight size={15} className="transition group-hover:translate-x-1" />
      </div>
    </Link>
  );
}

function Services() {
  const { t } = useLanguage();

  return (
    <div className="bg-slate-50 dark:bg-slate-950">
      <section className="bg-gradient-to-r from-teal-700 via-teal-600 to-cyan-600 px-6 py-20 text-center text-white">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-teal-100">
          {t("servicesEyebrow")}
        </p>

        <h1 className="font-display text-4xl font-bold sm:text-5xl">
          {t("servicesTitle")}
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-teal-50 sm:text-lg">
          Discover digital tools designed to improve medicine accessibility,
          healthcare coordination, and community support.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
            For Citizens
          </p>

          <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white">
            Your Healthcare Companion
          </h2>

          <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
            Access tools to search medicines, organize prescriptions, and manage
            medicine reminders.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {citizenServices.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200/70 bg-white px-6 py-16 dark:border-slate-800/80 dark:bg-slate-900/50">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              For Healthcare Providers
            </p>

            <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white">
              Tools for Healthcare Professionals
            </h2>

            <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
              Dedicated features to support pharmacies, PHCs, doctors, delivery
              partners, and administrators.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {providerServices.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
            Simple Process
          </p>

          <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white">
            How MedPulse AI Works
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              number: "01",
              title: "Create an Account",
              description:
                "Register or use demo access to enter the portal tailored to your role.",
            },
            {
              number: "02",
              title: "Explore Services",
              description:
                "Use medicine discovery, inventory tracking, e-prescriptions, and AI tools.",
            },
            {
              number: "03",
              title: "Stay Connected",
              description:
                "Coordinate across citizens, pharmacies, PHCs, doctors, and delivery partners.",
            },
          ].map((step) => (
            <div key={step.number} className="surface-card p-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-600 to-cyan-600 font-display text-lg font-bold text-white shadow-sm">
                {step.number}
              </div>

              <h3 className="mt-5 font-display text-xl font-semibold text-slate-900 dark:text-white">
                {step.title}
              </h3>

              <p className="mt-2.5 text-sm leading-6 text-slate-600 dark:text-slate-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-r from-teal-700 to-cyan-600 px-6 py-16 text-center text-white">
        <h2 className="font-display text-3xl font-bold">
          Explore a Smarter Healthcare Experience
        </h2>

        <p className="mx-auto mt-4 max-w-2xl leading-7 text-teal-100">
          Get started with MedPulse AI and explore services designed for a
          connected healthcare ecosystem.
        </p>

        <Link
          to="/register"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3 text-sm font-bold text-teal-700 transition hover:bg-teal-50"
        >
          Get Started
          <ArrowRight size={17} />
        </Link>
      </section>
    </div>
  );
}

export default Services;
