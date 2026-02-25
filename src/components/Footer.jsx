import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, MessageCircle } from "lucide-react";
import Logo from "./Logo";

const whatsappUrl =
  "https://wa.me/919876543210?text=Hello%20VoltCraft%20Engineering%2C%20I%20need%20a%20quotation.";
const socialLinks = [
  { href: whatsappUrl, label: "Chat with VoltCraft on WhatsApp", Icon: MessageCircle },
  { href: "https://www.instagram.com/voltcraftengineering", label: "Visit VoltCraft on Instagram", Icon: Instagram },
  { href: "https://www.facebook.com/voltcraftengineering", label: "Visit VoltCraft on Facebook", Icon: Facebook },
  { href: "https://www.linkedin.com/company/voltcraft-engineering", label: "Visit VoltCraft on LinkedIn", Icon: Linkedin },
];

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-slate-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <Logo small light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-200">
            VoltCraft Engineering delivers high-performance electrical systems with precision,
            safety, and long-term reliability.
          </p>
          <div className="mt-5 flex items-center gap-2" aria-label="Social media">
            {socialLinks.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-slate-100 transition hover:border-brand-yellow hover:bg-brand-yellow hover:text-brand-navy"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-200">
            <li>
              <Link className="transition hover:text-brand-yellow" to="/about">
                About Us
              </Link>
            </li>
            <li>
              <Link className="transition hover:text-brand-yellow" to="/services">
                Services
              </Link>
            </li>
            <li>
              <Link className="transition hover:text-brand-yellow" to="/projects">
                Projects
              </Link>
            </li>
            <li>
              <Link className="transition hover:text-brand-yellow" to="/contact">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold">Contact</h3>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-200">
            <li>VoltCraft Engineering</li>
            <li>Vithal Udyognagar GIDC, Anand, Gujarat</li>
            <li>Service Areas: Anand, Vadodara, Ahmedabad, Nadiad</li>
            <li>Contact: Dipendra Kumar Mishra</li>
            <li>
              <a href="tel:+919876543210" className="transition hover:text-brand-yellow" aria-label="Call VoltCraft Engineering">
                +91 89698 53434
              </a>
            </li>
            <li>
              <a
                href="mailto:voltcraftengineering@gmail.com"
                className="transition hover:text-brand-yellow"
                aria-label="Email VoltCraft Engineering"
              >
                voltcraftengineering@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-slate-300">
        © {new Date().getFullYear()} VoltCraft Engineering. All rights reserved.
      </div>
    </footer>
  );
}
