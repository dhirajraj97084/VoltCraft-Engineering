export default function SectionTitle({ badge, title, text, center = false }) {
  return (
    <div className={`${center ? "text-center" : ""}`}>
      <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue sm:text-sm sm:tracking-[0.18em]">
        {badge}
      </p>
      <h2
        className={`mt-3 max-w-4xl text-balance font-display text-2xl font-semibold leading-tight text-brand-navy sm:text-3xl md:text-4xl ${
          center ? "mx-auto" : ""
        }`}
      >
        {title}
      </h2>
      {text && (
        <p
          className={`mt-4 max-w-3xl text-base leading-relaxed text-slate-700 sm:text-lg ${
            center ? "mx-auto" : ""
          }`}
        >
          {text}
        </p>
      )}
    </div>
  );
}
