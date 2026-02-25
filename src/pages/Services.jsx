import { useEffect } from "react";
import PageHero from "../components/PageHero";
import SectionTitle from "../components/SectionTitle";
import { services } from "../data/services";

const fallbackImage =
  "https://images.pexels.com/photos/10871585/pexels-photo-10871585.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=750&dpr=1&fm=webp&q=80";

export default function Services() {
  useEffect(() => {
    document.title = "Services | VoltCraft Engineering";
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Complete Industrial O&M and Electrical Services"
        text="Execution-focused services for power generation units, electrical distribution systems, and plant reliability programs."
      />
      <section className="relative overflow-hidden py-16">
        <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
          <img
            src="https://images.pexels.com/photos/34194580/pexels-photo-34194580.jpeg?auto=compress&cs=tinysrgb&w=1800"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white via-brand-sky/25 to-white" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="Capabilities"
            title="Industrial Work Profile and Service Scope"
            text="Practical services for electrical installation, maintenance, panel work, and distribution reliability."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.title}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:border-brand-yellow hover:shadow-lift"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
                    onError={(event) => {
                      if (event.currentTarget.src !== fallbackImage) {
                        event.currentTarget.src = fallbackImage;
                      }
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/20 via-transparent to-transparent" />
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="font-display text-xl font-semibold text-brand-navy">{service.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-slate-700">{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
