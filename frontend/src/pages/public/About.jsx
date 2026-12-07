import {
  HeartPulse,
  Target,
  Eye,
  ShieldCheck,
  Users,
  Stethoscope,
  Pill,
  Activity,
} from "lucide-react";
import useLanguage from "../../hooks/useLanguage";

const features = [
  {
    icon: Pill,
    title: "Medicine Availability",
    description:
      "Help citizens discover medicines and check their availability through connected healthcare resources.",
  },
  {
    icon: HeartPulse,
    title: "Smart Healthcare",
    description:
      "Make healthcare information more accessible with technology-assisted recommendations and tools.",
  },
  {
    icon: Users,
    title: "Community Support",
    description:
      "Connect citizens, pharmacies, PHCs, doctors, and delivery partners through one unified platform.",
  },
  {
    icon: ShieldCheck,
    title: "Accessible Healthcare",
    description:
      "Support better access to essential medicine information and healthcare services.",
  },
];

function About() {
  const { t } = useLanguage();

  return (
    <div className="bg-slate-50 dark:bg-slate-950">
      <section className="bg-gradient-to-r from-teal-700 via-teal-600 to-cyan-600 px-6 py-20 text-center text-white">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-teal-100">
          {t("aboutEyebrow")}
        </p>

        <h1 className="font-display text-4xl font-bold sm:text-5xl">
          {t("aboutTitle")}
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-teal-50 sm:text-lg">
          MedPulse AI is a healthcare technology platform designed to improve
          medicine accessibility and connect citizens with healthcare resources.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-2">
        <div className="surface-card p-8">
          <div className="mb-5 inline-flex rounded-2xl bg-teal-50 p-3 text-teal-600 dark:bg-teal-950/60 dark:text-teal-300">
            <Target size={28} />
          </div>

          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Our Mission
          </h2>

          <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
            To make medicine information and essential healthcare resources
            easier to access by bringing citizens and healthcare providers
            together through technology.
          </p>
        </div>

        <div className="surface-card p-8">
          <div className="mb-5 inline-flex rounded-2xl bg-cyan-50 p-3 text-cyan-600 dark:bg-cyan-950/60 dark:text-cyan-300">
            <Eye size={28} />
          </div>

          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Our Vision
          </h2>

          <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
            To support a connected healthcare ecosystem where citizens,
            pharmacies, PHCs, doctors, and delivery partners can coordinate more effectively.
          </p>
        </div>
      </section>

      <section className="border-y border-slate-200/70 bg-white px-6 py-16 dark:border-slate-800/80 dark:bg-slate-900/50">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
              Who We Are
            </p>

            <h2 className="mt-3 font-display text-3xl font-bold text-slate-900 dark:text-white">
              Technology for Better Healthcare Coordination
            </h2>

            <p className="mt-5 leading-7 text-slate-600 dark:text-slate-300">
              MedPulse AI simplifies access to medicine availability data and
              improves coordination between every participant in the care network.
            </p>

            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
              The platform brings together citizens, pharmacies, Primary Health
              Centres, clinicians, and delivery partners with dedicated tools.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-teal-50 p-7 text-center dark:bg-teal-950/40">
              <Pill className="mx-auto text-teal-600 dark:text-teal-300" size={34} />
              <h3 className="mt-4 font-display font-semibold text-slate-900 dark:text-white">
                Medicines
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Search and availability
              </p>
            </div>

            <div className="mt-8 rounded-2xl bg-cyan-50 p-7 text-center dark:bg-cyan-950/40">
              <Stethoscope className="mx-auto text-cyan-600 dark:text-cyan-300" size={34} />
              <h3 className="mt-4 font-display font-semibold text-slate-900 dark:text-white">
                Healthcare
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Connected resources
              </p>
            </div>

            <div className="rounded-2xl bg-emerald-50 p-7 text-center dark:bg-emerald-950/40">
              <Users className="mx-auto text-emerald-600 dark:text-emerald-300" size={34} />
              <h3 className="mt-4 font-display font-semibold text-slate-900 dark:text-white">
                Community
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                People and providers
              </p>
            </div>

            <div className="mt-8 rounded-2xl bg-indigo-50 p-7 text-center dark:bg-indigo-950/40">
              <Activity className="mx-auto text-indigo-600 dark:text-indigo-300" size={34} />
              <h3 className="mt-4 font-display font-semibold text-slate-900 dark:text-white">
                Innovation
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                AI-driven tools
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
            What We Focus On
          </p>

          <h2 className="mt-3 font-display text-3xl font-bold text-slate-900 dark:text-white">
            Building a Connected Healthcare Platform
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="surface-card p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="inline-flex rounded-2xl bg-teal-50 p-3 text-teal-600 dark:bg-teal-950/60 dark:text-teal-300">
                  <Icon size={24} />
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-gradient-to-r from-teal-700 to-cyan-600 px-6 py-14 text-center text-white">
        <h2 className="font-display text-3xl font-bold">
          Healthcare Access Through Technology
        </h2>

        <p className="mx-auto mt-4 max-w-2xl leading-7 text-teal-100">
          MedPulse AI brings healthcare participants together with the goal of
          making medicine information and coordination more accessible.
        </p>
      </section>
    </div>
  );
}

export default About;
