import { useState } from "react";
import { NavLink } from "react-router-dom";
import Logo from "./Logo";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

const activeClass = "text-brand-navy";
const idleClass = "text-slate-700 hover:text-brand-navy";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <NavLink to="/" className="shrink-0" onClick={() => setIsOpen(false)}>
          <Logo />
        </NavLink>

        <button
          type="button"
          className="rounded-md border border-slate-200 p-2 text-brand-navy transition hover:border-brand-yellow md:hidden"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="block h-0.5 w-5 bg-current" />
          <span className="mt-1 block h-0.5 w-5 bg-current" />
          <span className="mt-1 block h-0.5 w-5 bg-current" />
        </button>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative text-[15px] font-medium transition ${isActive ? activeClass : idleClass}`
              }
            >
              {({ isActive }) => (
                <span className="group">
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-[2px] bg-brand-yellow transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </span>
              )}
            </NavLink>
          ))}
          <NavLink
            to="/contact"
            className="rounded-full bg-brand-navy px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-blue"
          >
            Get Quote
          </NavLink>
        </nav>
      </div>

      {isOpen && (
        <nav
          id="mobile-menu"
          className="border-t border-slate-200 bg-white px-4 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="space-y-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block rounded-md px-3 py-2.5 text-base font-medium ${
                    isActive ? "bg-brand-sky text-brand-navy" : "text-slate-700 hover:bg-slate-100"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
