import { useEffect, useRef, useState } from "react";
import PageHero from "../components/PageHero";
import SectionTitle from "../components/SectionTitle";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    document.title = "Contact | VoltCraft Engineering";
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    timeoutRef.current = setTimeout(() => {
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Discuss Your Industrial Electrical Requirement"
        text="Share your factory or plant requirement and VoltCraft Engineering will provide a practical execution plan."
      />
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionTitle
              badge="Get In Touch"
              title="Talk to VoltCraft Engineering"
              text="For installation, maintenance, panel work, and machine electrical services, contact our team directly."
            />
            <div className="mt-6 space-y-4 text-slate-700">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-blue">
                  Head Office
                </p>
                <p className="mt-2 text-base leading-relaxed">Vithal Udyognagar GIDC, Anand, Gujarat</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-blue">
                  Regional Service Presence
                </p>
                <p className="mt-2 text-base leading-relaxed">Anand, Vadodara, Ahmedabad, Nadiad</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-base font-semibold leading-relaxed">Dipendra Kumar Mishra (Proprietor)</p>
                <p className="text-base leading-relaxed">+91 98765 43210</p>
                <p className="break-all text-base leading-relaxed sm:break-normal">dsengg@gmail.com</p>
              </div>
            </div>
          </div>

          <form
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft sm:p-7"
            onSubmit={handleSubmit}
            aria-label="Contact form"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold text-slate-800">
                Full Name
                <input
                  type="text"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base text-slate-800 outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                  placeholder="Your name"
                />
              </label>
              <label className="text-sm font-semibold text-slate-800">
                Phone
                <input
                  type="tel"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base text-slate-800 outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                  placeholder="+1 (___) ___-____"
                />
              </label>
            </div>

            <label className="mt-4 block text-sm font-semibold text-slate-800">
              Email
              <input
                type="email"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base text-slate-800 outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                placeholder="name@company.com"
              />
            </label>

            <label className="mt-4 block text-sm font-semibold text-slate-800">
              Service Type
              <select className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base text-slate-800 outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20">
                <option>Industrial Electrical Installation</option>
                <option>Plant Maintenance Services</option>
                <option>HT/LT Panel Work</option>
                <option>Machine Electrical Services</option>
                <option>DG Set Maintenance</option>
                <option>Lighting &amp; Power Distribution</option>
              </select>
            </label>

            <label className="mt-4 block text-sm font-semibold text-slate-800">
              Project Details
              <textarea
                rows={5}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base text-slate-800 outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                placeholder="Tell us about your project scope, timeline, and requirements."
              />
            </label>

            <button
              type="submit"
              className="mt-6 w-full rounded-lg bg-brand-navy px-4 py-3 font-semibold text-white transition hover:bg-brand-blue disabled:cursor-not-allowed disabled:opacity-70"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send Inquiry"}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
