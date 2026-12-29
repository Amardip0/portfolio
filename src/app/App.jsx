import { useEffect, useState } from "react";
import {
  scrollToSection,
  useReveal,
  useScrollFlags,
} from "../hooks/usePortfolioHooks.js";
import {
  MenuOverlay,
  ProgressBar,
  ToTop,
  TopBar,
} from "../components/CommonUI.jsx";
import {
  About,
  Contact,
  Footer,
  GitHub,
  Hero,
  Journey,
  Projects,
} from "../sections/PortfolioSections.jsx";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrolled, showTop } = useScrollFlags();

  useReveal();

  useEffect(() => {
    document.body.classList.toggle("lock", menuOpen);
    return () => document.body.classList.remove("lock");
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ProgressBar />
      <TopBar
        scrolled={scrolled}
        onJump={scrollToSection}
        onMenuOpen={() => setMenuOpen(true)}
      />
      <MenuOverlay
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onJump={scrollToSection}
      />
      <ToTop visible={showTop} onTop={() => scrollToSection("hero")} />
      <main id="main">
        <Hero onJump={scrollToSection} />
        <About />
        <Projects />
        <GitHub />
        <Journey />
        <Contact />
      </main>
      <Footer onJump={scrollToSection} />
    </>
  );
}
