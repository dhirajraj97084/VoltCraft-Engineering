import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import SectionTitle from "../components/SectionTitle";
import { services } from "../data/services";
import { projects } from "../data/projects";

const fallbackImage =
  "https://images.pexels.com/photos/10871585/pexels-photo-10871585.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1400&h=900&dpr=1&fm=webp&q=80";
const whatsappUrl =
  "https://wa.me/919876543210?text=Hello%20VoltCraft%20Engineering%2C%20I%20need%20a%20quotation.";

function ServiceCard({ item, idx }) {
  return (
    <article
      className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition hover:-translate-y-1 hover:border-brand-yellow hover:shadow-lift"
      style={{ animationDelay: `${idx * 80}ms` }}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          decoding="async"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
          onError={(event) => {
            if (event.currentTarget.src !== fallbackImage) {
              event.currentTarget.src = fallbackImage;
            }
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/55 via-brand-navy/20 to-transparent" />
      </div>
      <div className="p-6">
        <div className="inline-flex rounded-lg bg-brand-sky p-3 text-brand-blue">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d={item.icon} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="mt-5 font-display text-xl font-semibold text-brand-navy">{item.title}</h3>
        <p className="mt-3 text-base leading-relaxed text-slate-700">{item.description}</p>
      </div>
    </article>
  );
}

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    document.title = "VoltCraft Engineering | Precision Power Solutions";
  }, []);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const featuredProjects = projects.slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-14 text-white sm:pb-20 sm:pt-16">
        <div
          className="absolute inset-0 scale-110 will-change-transform"
          style={{ transform: `translateY(${Math.min(scrollY * 0.2, 80)}px)` }}
        >
          <img
            src="https://images.pexels.com/photos/33694031/pexels-photo-33694031.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Industrial electrical site with engineers"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            sizes="100vw"
            className="h-full w-full object-cover"
            onError={(event) => {
              if (event.currentTarget.src !== fallbackImage) {
                event.currentTarget.src = fallbackImage;
              }
            }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/90 via-brand-navy/85 to-brand-navy/75" />
        <div className="absolute -right-16 top-10 h-60 w-60 animate-float rounded-full bg-brand-yellow/15 blur-3xl" />
        <div className="absolute -left-16 bottom-8 h-52 w-52 animate-float rounded-full bg-sky-400/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="animate-fadeUp">
            <p className="max-w-2xl text-balance font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand-yellow sm:text-sm sm:tracking-[0.22em]">
              Nature of Business: Industrial Electrical Installation & Maintenance Contractor
            </p>
            <h1 className="mt-4 max-w-2xl text-balance font-display text-3xl font-semibold leading-tight sm:text-5xl">
              Industrial Electrical Installation and Maintenance Services
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-100 sm:text-lg">
              VoltCraft Engineering delivers practical field-focused electrical services across
              factory maintenance, panel work, machine electrical support, and distribution systems.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="rounded-full bg-brand-yellow px-6 py-3 font-semibold text-brand-navy transition hover:brightness-95"
              >
                Request Consultation
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with VoltCraft Engineering on WhatsApp"
                className="rounded-full border border-white/40 px-6 py-3 font-semibold transition hover:border-brand-yellow hover:text-brand-yellow"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="animate-fadeUp rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm [animation-delay:150ms]">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white/10 p-5">
                <p className="text-2xl font-semibold text-brand-yellow sm:text-3xl">12+</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-100">Years in Industrial Services</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-5">
                <p className="text-2xl font-semibold text-brand-yellow sm:text-3xl">240+</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-100">Industrial Interventions</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-5">
                <p className="text-2xl font-semibold text-brand-yellow sm:text-3xl">99.2%</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-100">Operational Continuity</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-5">
                <p className="text-2xl font-semibold text-brand-yellow sm:text-3xl">24/7</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-100">Troubleshooting Support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-20">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white via-brand-sky/30 to-white" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="Core Services"
            title="Work Profile for Industrial Facilities"
            text="Execution-driven electrical services tailored for plant reliability, safety, and day-to-day operational continuity."
            center
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service, idx) => (
              <ServiceCard item={service} key={service.title} idx={idx} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-brand-sky/45 py-20">
        <div className="pointer-events-none absolute inset-0 opacity-[0.08]">
          <img
            src="https://images.pexels.com/photos/28942196/pexels-photo-28942196.jpeg?auto=compress&cs=tinysrgb&w=1800"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="Featured Work"
            title="Projects That Power Growth"
            text="A snapshot of recent engagements delivered with measurable operational impact."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredProjects.map((project) => (
              <article
                key={project.name}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <img
                  src={project.image}
                  alt={project.name}
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="aspect-[16/10] w-full object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
                  onError={(event) => {
                    if (event.currentTarget.src !== fallbackImage) {
                      event.currentTarget.src = fallbackImage;
                    }
                  }}
                />
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue sm:tracking-[0.2em]">
                    {project.category}
                  </p>
                  <h3 className="mt-3 font-display text-xl font-semibold text-brand-navy">
                    {project.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">{project.summary}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10">
            <Link
              to="/projects"
              className="inline-flex rounded-full border border-brand-navy px-5 py-2 text-sm font-semibold text-brand-navy transition hover:bg-brand-navy hover:text-white"
            >
              Explore All Projects
            </Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/7739856/pexels-photo-7739856.jpeg?auto=compress&cs=tinysrgb&w=1800"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-brand-navy/82" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand-yellow sm:text-sm sm:tracking-[0.2em]">
            Need Industrial Electrical Support?
          </p>
          <h2 className="mx-auto mt-4 max-w-4xl text-balance font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Partner with VoltCraft Engineering for Reliable Field Execution
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-slate-100 sm:text-lg">
            Installation, maintenance, panel work, and machine electrical services delivered with
            strict safety and technical discipline.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="rounded-full bg-brand-yellow px-6 py-3 text-sm font-semibold text-brand-navy transition hover:brightness-95"
            >
              Schedule a Site Discussion
            </Link>
            <Link
              to="/services"
              className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:border-brand-yellow hover:text-brand-yellow"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
