import { useEffect, useState } from "react";

export default function ScrollTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-24 right-6 z-40 rounded-full bg-brand-yellow px-4 py-2 text-sm font-semibold text-brand-navy shadow-lift transition hover:-translate-y-0.5"
      aria-label="Scroll to top"
    >
      Top
    </button>
  );
}
