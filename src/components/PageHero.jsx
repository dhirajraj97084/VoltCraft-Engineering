export default function PageHero({ eyebrow, title, text }) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-brand-sky/60 py-14 sm:py-16">
      <div className="absolute inset-0 bg-gridPattern bg-[size:20px_20px] opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-r from-white/70 to-white/35" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="max-w-3xl font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue sm:text-sm sm:tracking-[0.2em]">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-4xl text-balance font-display text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700 sm:text-lg">{text}</p>
      </div>
    </section>
  );
}
