import { Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollTopButton from "./components/ScrollTopButton";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

function ScrollToTopOnRouteChange() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}

function NotFound() {
  useEffect(() => {
    document.title = "404 | VoltCraft Engineering";
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-brand-blue">
        404 Error
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-brand-navy sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-slate-700">
        The page you requested could not be found. Please return to the homepage.
      </p>
      <a
        href="/"
        className="mt-8 inline-flex rounded-full bg-brand-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-blue"
      >
        Go to Homepage
      </a>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white font-body text-brand-ink antialiased">
      <a
        href="#main-content"
        className="sr-only z-[60] rounded-md bg-brand-yellow px-4 py-2 font-semibold text-brand-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      <ScrollToTopOnRouteChange />
      <Navbar />
      <main id="main-content" className="pt-20" role="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <ScrollTopButton />
    </div>
  );
}
