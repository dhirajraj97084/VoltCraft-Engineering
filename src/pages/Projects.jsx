import { useEffect } from "react";
import PageHero from "../components/PageHero";
import SectionTitle from "../components/SectionTitle";
import { projects } from "../data/projects";

const fallbackImage =
  "https://images.pexels.com/photos/10871585/pexels-photo-10871585.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=750&dpr=1&fm=webp&q=80";

export default function Projects() {
  useEffect(() => {
    document.title = "Projects | VoltCraft Engineering";
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Project Portfolio"
        title="Execution Across Thermal, Captive, and Industrial Plants"
        text="Representative assignments showing our depth in operations, maintenance, commissioning, and performance enhancement."
      />
      <section className="relative overflow-hidden py-16">
        <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
          <img
            src="https://images.pexels.com/photos/33694032/pexels-photo-33694032.jpeg?auto=compress&cs=tinysrgb&w=1800"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="Recent Deliveries"
            title="A Gallery of Engineered Outcomes"
            text="Every project is delivered with disciplined planning, robust QA, and strict safety control."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.name}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:border-brand-yellow hover:shadow-lift"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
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
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/75 via-brand-navy/25 to-transparent p-5 transition group-hover:from-brand-navy/85" />
                  <p className="absolute bottom-4 left-5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-yellow sm:tracking-[0.2em]">
                    {project.category}
                  </p>
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="font-display text-xl font-semibold text-brand-navy">{project.name}</h3>
                  <p className="mt-3 text-base leading-relaxed text-slate-700">{project.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
