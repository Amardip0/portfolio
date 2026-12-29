import { useRef } from "react";
import { PROFILE } from "../data/portfolioData.js";
import { useScrollProgress } from "../hooks/usePortfolioHooks.js";

export const NAV_ITEMS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

/**
 * Hairline 2px Cobalt Blue scroll progress indicator fixed at the top edge.
 */
export function ProgressBar() {
  const barRef = useRef(null);
  useScrollProgress(barRef);
  return <div className="scroll-progress" ref={barRef} aria-hidden="true" />;
}

/**
 * Tactile pill button with optional arrow slide micro-interaction.
 */
export function Btn({
  variant = "dark",
  href,
  arrow,
  className = "",
  children,
  ...rest
}) {
  const Comp = href ? "a" : "button";
  const classes = `pill-btn pill-btn--${variant} ${className}`.trim();
  return (
    <Comp className={classes} href={href} {...rest}>
      <span>{children}</span>
      {arrow && (
        <span className="pill-btn__arrow" aria-hidden="true">
          {arrow}
        </span>
      )}
    </Comp>
  );
}

/**
 * Standard editorial section header with mono index + crisp title.
 */
export function SectionHeader({ index, eyebrow, title, subtitle }) {
  return (
    <div className="section-head" data-reveal="">
      <div className="section-eyebrow mono">
        <span className="section-index">{index}</span>
        <span>/</span>
        <span>{eyebrow}</span>
      </div>
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}

/**
 * Minimal top navigation bar: logo badge + name left, links center, blue CTA right.
 */
export function TopBar({ scrolled, onJump, onMenuOpen }) {
  const handleLink = (e, id) => {
    e.preventDefault();
    onJump(id);
  };

  return (
    <header className={`topbar ${scrolled ? "is-scrolled" : ""}`}>
      <div className="topbar__inner">
        <a
          className="brand"
          href="#hero"
          onClick={(e) => handleLink(e, "hero")}
        >
          <span className="brand__badge" aria-hidden="true">
            AC
          </span>
          <span className="brand__name">
            {PROFILE.name} {PROFILE.surname}
          </span>
        </a>

        <nav className="topbar__nav" aria-label="Primary">
          {NAV_ITEMS.map(({ id, label }) => (
            <a
              key={id}
              className="topbar__link"
              href={`#${id}`}
              onClick={(e) => handleLink(e, id)}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="topbar__actions">
          <Btn
            variant="primary"
            href="#contact"
            onClick={(e) => handleLink(e, "contact")}
            className="topbar__cta"
          >
            Contact Me
          </Btn>
          <button
            type="button"
            className="menu-toggle"
            onClick={onMenuOpen}
            aria-label="Open navigation menu"
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

/**
 * Clean full-screen mobile navigation drawer.
 */
export function MenuOverlay({ open, onClose, onJump }) {
  const handleJump = (e, id) => {
    e.preventDefault();
    onClose();
    onJump(id);
  };

  return (
    <div
      className={`mobile-menu ${open ? "is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      aria-hidden={!open}
    >
      <div className="mobile-menu__head">
        <span className="brand">
          <span className="brand__badge" aria-hidden="true">
            AC
          </span>
          <span className="brand__name">
            {PROFILE.name} {PROFILE.surname}
          </span>
        </span>
        <button
          type="button"
          className="mobile-menu__close"
          onClick={onClose}
          aria-label="Close navigation menu"
        >
          &times;
        </button>
      </div>

      <nav className="mobile-menu__links" aria-label="Mobile">
        {NAV_ITEMS.map(({ id, label }, i) => (
          <a
            key={id}
            href={`#${id}`}
            className="mobile-menu__link"
            onClick={(e) => handleJump(e, id)}
          >
            <span className="mono">0{i + 1}</span>
            <span>{label}</span>
          </a>
        ))}
      </nav>

      <div className="mobile-menu__foot">
        <Btn variant="primary" href={PROFILE.resume} download>
          Download Resume (PDF)
        </Btn>
        <a className="mobile-menu__email" href={`mailto:${PROFILE.email}`}>
          {PROFILE.email}
        </a>
      </div>
    </div>
  );
}

/**
 * Subtle back-to-top floating button.
 */
export function ToTop({ visible, onTop }) {
  return (
    <button
      type="button"
      className={`to-top ${visible ? "is-visible" : ""}`}
      onClick={onTop}
      aria-label="Back to top"
    >
      &uarr;
    </button>
  );
}
