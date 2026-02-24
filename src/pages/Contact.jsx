import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import toast, { Toaster } from "react-hot-toast";
import PageHero from "../components/PageHero";
import SectionTitle from "../components/SectionTitle";

const EMAILJS_SERVICE_ID = "voltcraft@123";
const EMAILJS_TEMPLATE_ID = "template_2m0ph5q";
const EMAILJS_PUBLIC_KEY = "Gngus3WvsDOMEycbI";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef(null);

  useEffect(() => {
    document.title = "Contact | VoltCraft Engineering";
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!formRef.current) {
      return;
    }

    const formData = new FormData(formRef.current);
    const userName = String(formData.get("user_name") || "").trim();
    const userPhone = String(formData.get("user_phone") || "").trim();
    const userEmail = String(formData.get("user_email") || "").trim();
    const serviceType = String(formData.get("service_type") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!userName || !userPhone || !userEmail || !serviceType || !message) {
      toast.error("Please complete all required fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    if (!emailPattern.test(userEmail)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    const phonePattern = /^\+?[0-9\s()-]{7,20}$/;
    const phoneDigitsCount = userPhone.replace(/\D/g, "").length;
    if (!phonePattern.test(userPhone) || phoneDigitsCount < 7) {
      toast.error("Please enter a valid phone number.");
      return;
    }

    setIsSubmitting(true);

    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, {
        publicKey: EMAILJS_PUBLIC_KEY,
      });
      formRef.current.reset();
      toast.success("Inquiry sent successfully");
    } catch (error) {
      toast.error("Failed to send inquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            background: "#0b1f3a",
            color: "#f8fafc",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            fontSize: "14px",
          },
        }}
      />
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
                <p className="text-base leading-relaxed">+91 89698 53434</p>
                <p className="break-all text-base leading-relaxed sm:break-normal">voltcraftengineering@gmail.com</p>
              </div>
            </div>
          </div>

          <form
            ref={formRef}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft sm:p-7"
            onSubmit={handleSubmit}
            aria-label="Contact form"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold text-slate-800">
                Full Name
                <input
                  name="user_name"
                  type="text"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base text-slate-800 outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                  placeholder="Your name"
                  autoComplete="name"
                  required
                />
              </label>
              <label className="text-sm font-semibold text-slate-800">
                Phone
                <input
                  name="user_phone"
                  type="tel"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base text-slate-800 outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                  placeholder="Mobile Number"
                  autoComplete="tel"
                  inputMode="tel"
                  required
                />
              </label>
            </div>

            <label className="mt-4 block text-sm font-semibold text-slate-800">
              Email
              <input
                name="user_email"
                type="email"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base text-slate-800 outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                placeholder="voltcraftengineering@gmail.com"
                autoComplete="email"
                required
              />
            </label>

            <label className="mt-4 block text-sm font-semibold text-slate-800">
              Service Type
              <select
                name="service_type"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base text-slate-800 outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                required
              >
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
                name="message"
                rows={5}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base text-slate-800 outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                placeholder="Tell us about your project scope, timeline, and requirements."
                required
              />
            </label>

            <button
              type="submit"
              className="mt-6 w-full rounded-lg bg-brand-navy px-4 py-3 font-semibold text-white transition hover:bg-brand-blue disabled:cursor-not-allowed disabled:opacity-70"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
            >
              {isSubmitting ? (
                <span className="inline-flex items-center justify-center gap-2">
                  <svg
                    className="h-4 w-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="9"
                      className="opacity-25"
                      stroke="currentColor"
                      strokeWidth="3"
                    />
                    <path
                      d="M21 12a9 9 0 00-9-9"
                      className="opacity-100"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                  Sending...
                </span>
              ) : (
                "Send Inquiry"
              )}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
