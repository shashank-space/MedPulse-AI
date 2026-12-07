import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  ChevronDown,
  CheckCircle,
  HeartPulse,
} from "lucide-react";
import useLanguage from "../../hooks/useLanguage";

const contactDetails = [
  {
    icon: Mail,
    title: "Email Us",
    value: "support@medpulseai.com",
    description: "Send us your questions anytime.",
  },
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 95085 65067",
    description: "Monday to Saturday, 10 AM – 6 PM.",
  },
  {
    icon: MapPin,
    title: "Our Location",
    value: "Sehore, Bhopal, Madhya Pradesh, India",
    description: "Supporting healthcare communities across India.",
  },
  {
    icon: Clock,
    title: "Working Hours",
    value: "10:00 AM – 6:00 PM",
    description: "Monday to Saturday.",
  },
];

const faqs = [
  {
    question: "What is MedPulse AI?",
    answer:
      "MedPulse AI is a healthcare technology platform designed to improve medicine accessibility and coordination between citizens and healthcare providers.",
  },
  {
    question: "Who can use MedPulse AI?",
    answer:
      "The platform supports Citizens, Pharmacies, Primary Health Centres, Doctors, Delivery Partners, and Administrators.",
  },
  {
    question: "Can I search for medicines?",
    answer:
      "Yes. Citizens can search medicines, review availability, and discover nearby pharmacies on interactive maps.",
  },
  {
    question: "Does MedPulse AI provide medical prescriptions?",
    answer:
      "Authorized doctors on the platform can issue digital prescriptions. AI tools provide informational support only.",
  },
];

function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950">
      <section className="bg-gradient-to-r from-teal-700 via-teal-600 to-cyan-600 px-6 py-20 text-center text-white">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
          <MessageCircle size={32} />
        </div>

        <p className="text-xs font-bold uppercase tracking-widest text-teal-100">
          {t("contactEyebrow")}
        </p>

        <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
          {t("contactTitle")}
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-7 text-teal-50">
          Have questions, suggestions, or feedback? Get in touch with the MedPulse AI team.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {contactDetails.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="surface-card p-5">
                <div className="inline-flex rounded-2xl bg-teal-50 p-3 text-teal-600 dark:bg-teal-950/60 dark:text-teal-300">
                  <Icon size={22} />
                </div>
                <h3 className="mt-4 font-display font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 break-words text-sm font-medium text-teal-600 dark:text-teal-400">
                  {item.value}
                </p>
                <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-y border-slate-200/70 bg-white px-6 py-16 dark:border-slate-800/80 dark:bg-slate-900/50">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
              Get In Touch
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-slate-900 dark:text-white">
              Let's Start a Conversation
            </h2>
            <p className="mt-5 leading-7 text-slate-600 dark:text-slate-400">
              Whether you have a question about our platform, need help understanding a feature, or want to partner with us, we're happy to hear from you.
            </p>

            <div className="mt-8 rounded-2xl bg-gradient-to-br from-teal-700 to-cyan-600 p-7 text-white shadow-lg">
              <HeartPulse size={34} />
              <h3 className="mt-5 font-display text-xl font-bold">
                Better Healthcare Through Technology
              </h3>
              <p className="mt-3 text-sm leading-7 text-teal-50">
                Making healthcare information and medicine accessibility easier through a connected digital platform.
              </p>
            </div>
          </div>

          <div className="surface-card p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Send Us a Message
            </h2>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
              Fill in the details below and our team will respond promptly.
            </p>

            {submitted && (
              <div
                role="status"
                className="mt-6 flex gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
              >
                <CheckCircle size={20} className="shrink-0" />
                <div>
                  <p className="text-sm font-semibold">Message submitted!</p>
                  <p className="mt-0.5 text-xs">
                    Thank you for contacting MedPulse AI. Our support team has received your inquiry.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  maxLength={80}
                  className="input-field"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  required
                  className="input-field"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Subject *
                </label>
                <select
                  id="contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="input-field"
                >
                  <option value="" disabled>
                    Select a subject
                  </option>
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Technical Support">Technical Support</option>
                  <option value="Medicine Services">Medicine Services</option>
                  <option value="Partnership">Partnership</option>
                  <option value="Feedback">Feedback</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Your Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows={4}
                  minLength={10}
                  maxLength={1000}
                  required
                  className="input-field resize-none"
                />
                <p className="mt-1 text-right text-xs text-slate-400">
                  {formData.message.length}/1000 characters
                </p>
              </div>

              <button type="submit" className="btn-primary w-full py-3">
                Send Message
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16">
        <div className="mb-10 text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
            FAQs
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3.5">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div key={faq.question} className="surface-card overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/40"
                >
                  <span className="font-display font-semibold text-slate-900 dark:text-white">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={19}
                    className={`shrink-0 text-teal-600 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-4 text-sm leading-6 text-slate-600 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default Contact;
