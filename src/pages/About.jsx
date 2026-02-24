import { useEffect } from "react";
import PageHero from "../components/PageHero";
import SectionTitle from "../components/SectionTitle";

const principles = [
  "Industrial electrical installation with safety-first execution",
  "Factory and plant maintenance for stable operations",
  "Panel wiring, PLC integration, and machine electrical services",
  "Motor, transformer, DG, and power distribution reliability",
];

export default function About() {
  useEffect(() => {
    document.title = "About | VoltCraft Engineering";
  }, []);

  return (
    <>
      <PageHero
        eyebrow="About VoltCraft"
        title="Industrial Electrical Installation and Maintenance Specialists"
        text="VoltCraft Engineering delivers practical, execution-ready electrical services for factories, process plants, and industrial infrastructure."
      />

      <section className="relative overflow-hidden py-16">
        <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
          <img
            src="https://images.pexels.com/photos/11125742/pexels-photo-11125742.jpeg?auto=compress&cs=tinysrgb&w=1800"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white via-brand-sky/20 to-white" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionTitle
              badge="Nature of Business"
              title="Industrial Electrical Installation & Maintenance Contractor"
              text="Our team supports industrial clients with electrical installation, preventive and corrective maintenance, panel work, and machine-side electrical services."
            />
            <p className="mt-5 text-base leading-relaxed text-slate-700">
              We execute site-focused work with professional supervision for HT/LT panels, PLC
              systems, DG set maintenance, and lighting/power distribution requirements.
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 shadow-soft">
              <img
                src="https://images.pexels.com/photos/10871585/pexels-photo-10871585.jpeg?auto=compress&cs=tinysrgb&w=1400"
                alt="Electrical engineers at work in industrial facility"
                loading="lazy"
                decoding="async"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-[16/10] w-full object-cover"
                onError={(event) => {
                  event.currentTarget.src =
                    "https://images.pexels.com/photos/27102114/pexels-photo-27102114.jpeg?auto=compress&cs=tinysrgb&w=1200";
                }}
              />
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
            <h3 className="font-display text-xl font-semibold text-brand-navy">Our Principles</h3>
            <ul className="mt-5 space-y-3">
              {principles.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base leading-relaxed text-slate-700">
                  <span className="mt-2 inline-block h-2 w-2 rounded-full bg-brand-yellow" />
                  {item}
                </li>
              ))}
            </ul>
            <h4 className="mt-8 font-display text-lg font-semibold text-brand-navy">Service Areas</h4>
            <p className="mt-3 text-base leading-relaxed text-slate-700">
              Anand, Vadodara, Ahmedabad, and Nadiad with support for surrounding industrial
              zones in Gujarat.
            </p>
            <h4 className="mt-8 font-display text-lg font-semibold text-brand-navy">Contact Person</h4>
            <p className="mt-3 text-base leading-relaxed text-slate-700">Dipendra Kumar Mishra, Proprietor</p>
          </div>
        </div>
      </section>
    </>
  );
}
