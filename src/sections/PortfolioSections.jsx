import { useEffect, useRef, useState } from "react";
import {
  ABOUT,
  GH_USER,
  JOURNEY,
  MARQUEE,
  PROFILE,
  PROJECTS,
  SKILLS,
  STATS,
} from "../data/portfolioData.js";
import { useReveal, useStickyStack } from "../hooks/usePortfolioHooks.js";
import { Btn, NAV_ITEMS, SectionHeader } from "../components/CommonUI.jsx";

function Clock() {
  const fmt = () =>
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return <>{time} IST</>;
}

/* ---------- Project Preview Visuals (light, crisp architectural frames) ---------- */

const WebPreview = ({ title }) => (
  <div className="mockup mockup--web" aria-hidden="true">
    <div className="mockup__bar">
      <span />
      <span />
      <span />
      <span className="mockup__url mono">{title.toLowerCase().replace(/\s+/g, "")}.app</span>
    </div>
    <div className="mockup__body">
      <div className="mockup__hero-block" />
      <div className="mockup__grid3">
        <div />
        <div />
        <div />
      </div>
      <div className="mockup__lines">
        <span />
        <span />
      </div>
    </div>
  </div>
);

const StudentsPreview = () => (
  <div className="mockup mockup--phone" aria-hidden="true">
    <div className="mockup__phone-notch" />
    <div className="mockup__phone-title mono">Student Records</div>
    <div className="mockup__fields">
      <span />
      <span />
      <span />
    </div>
    <div className="mockup__pill" />
    <div className="mockup__list">
      <span />
      <span />
    </div>
  </div>
);

const FoodPreview = () => (
  <div className="mockup mockup--phone" aria-hidden="true">
    <div className="mockup__phone-notch" />
    <div className="mockup__phone-title mono">YummCart</div>
    <div className="mockup__banner" />
    <div className="mockup__grid2">
      <div />
      <div />
      <div />
      <div />
    </div>
  </div>
);

const MusicPreview = () => (
  <div className="mockup mockup--phone mockup--dark" aria-hidden="true">
    <div className="mockup__phone-notch" />
    <div className="mockup__phone-title mono">Now Playing</div>
    <div className="mockup__album" />
    <div className="mockup__bars">
      <span />
      <span />
      <span />
      <span />
      <span />
    </div>
    <div className="mockup__track" />
  </div>
);

const PROJECT_VISUALS = {
  web: WebPreview,
  students: StudentsPreview,
  food: FoodPreview,
  music: MusicPreview,
};

const HERO_PILLS = [
  "React",
  "Node.js",
  "MongoDB",
  "Express.js",
  "Kotlin",
  "Jetpack Compose",
  "PHP",
  "MySQL",
  "Java",
  "SQLite",
];

/* ================= HERO + MARQUEE ================= */

export function Hero({ onJump }) {
  const handleJump = (e, id) => {
    e.preventDefault();
    onJump(id);
  };

  return (
    <section id="hero" className="hero section-canvas">
      <div className="container hero__inner">
        <div className="hero__top hero-enter" style={{ "--d": "0ms" }}>
          <span className="status-pill mono">
            <span className="status-dot" aria-hidden="true" />
            Available for work
          </span>
          <span className="hero__clock mono">
            {PROFILE.city} &middot; <Clock />
          </span>
        </div>

        <h1 className="hero__title hero-enter" style={{ "--d": "80ms" }}>
          I&apos;m {PROFILE.name} {PROFILE.surname}.
        </h1>

        <p className="hero__tagline hero-enter" style={{ "--d": "150ms" }}>
          {PROFILE.tagline}
        </p>

        <div className="hero__grid">
          <div className="hero__bio hero-enter" style={{ "--d": "220ms" }}>
            <div className="hero__label mono">Full-Stack &amp; Android</div>
            <p>{PROFILE.lead}</p>
            <div className="hero__meta-row mono">
              <span>MCA Student &middot; UTU</span>
              <a href={PROFILE.resume} download className="hero__resume-link">
                Resume PDF &darr;
              </a>
            </div>
          </div>

          <div className="hero__center hero-enter" style={{ "--d": "280ms" }}>
            <div className="portrait-card">
              <div className="portrait-card__top mono">
                <span>PORTFOLIO &copy;26</span>
                <span className="portrait-card__dot" aria-hidden="true" />
              </div>
              <div className="portrait-card__monogram" aria-hidden="true">
                <span>AC</span>
              </div>
              <div className="portrait-card__info">
                <strong>
                  {PROFILE.name} {PROFILE.surname}
                </strong>
                <span>Full-Stack Web &amp; Native Android</span>
              </div>
            </div>

            <div className="hero__cta">
              <Btn
                variant="dark"
                href="#projects"
                arrow="&rarr;"
                onClick={(e) => handleJump(e, "projects")}
              >
                View My Work
              </Btn>
              <Btn
                variant="light"
                href="#contact"
                onClick={(e) => handleJump(e, "contact")}
              >
                Let&apos;s Talk
              </Btn>
            </div>
          </div>

          <div className="hero__skills hero-enter" style={{ "--d": "340ms" }}>
            <div className="hero__label mono">Core Stack</div>
            <div className="skill-pills">
              {HERO_PILLS.map((skill) => (
                <span key={skill} className="skill-pill">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Marquee />
    </section>
  );
}

export function Marquee() {
  const base = MARQUEE.filter((w) => w !== "✦");
  const items = [...base, ...base];
  return (
    <div className="marquee" aria-label="Core technologies">
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <div className="marquee__group" key={copy} aria-hidden={copy === 1}>
            {items.map((item, idx) => (
              <span className="marquee__item mono" key={`${copy}-${idx}`}>
                <span>{item}</span>
                <span className="marquee__sep" aria-hidden="true">
                  /
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ================= ABOUT ================= */

export function About() {
  return (
    <section id="about" className="section section-canvas">
      <div className="container">
        <SectionHeader
          index="01"
          eyebrow="About"
          title="Who's behind the code."
          subtitle={PROFILE.lead}
        />

        <div className="about-grid">
          {ABOUT.map(([label, heading, text], i) => (
            <article
              className="surface-card about-card"
              key={label}
              data-reveal=""
              style={{ "--stagger": `${i * 70}ms` }}
            >
              <span className="about-card__label mono">{label}</span>
              <h3>{heading}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>

        <div className="stats-bar" data-reveal="">
          {STATS.map(([num, label, decimals]) => (
            <div className="stat-item" key={label}>
              <strong className="stat-item__value">
                {decimals ? Number(num).toFixed(decimals) : num}
              </strong>
              <span className="stat-item__label mono">{label}</span>
            </div>
          ))}
          <div className="stat-item stat-item--resume">
            <Btn variant="light" href={PROFILE.resume} download arrow="&darr;">
              Resume PDF
            </Btn>
            <Btn variant="light" href={PROFILE.resumeDocx} download>
              Word (.docx)
            </Btn>
          </div>
        </div>

        <div className="toolkit-grid" data-reveal="">
          {SKILLS.map(([group, , tags]) => (
            <div className="surface-card toolkit-card" key={group}>
              <h3 className="toolkit-card__title">{group}</h3>
              <div className="toolkit-card__tags">
                {tags.map((tag) => (
                  <span key={tag} className="tag-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= PROJECTS ================= */

export function Projects() {
  return (
    <section id="projects" className="section section-canvas">
      <div className="container">
        <SectionHeader
          index="02"
          eyebrow="Selected Work"
          title="Projects built end to end."
          subtitle="Full-stack web applications and native Android projects focused on clean architecture and practical workflows."
        />

        <div className="projects-grid">
          {PROJECTS.map((project, i) => {
            const Visual = PROJECT_VISUALS[project.v] || WebPreview;
            return (
              <article
                className="surface-card project-card"
                key={project.title}
                data-reveal=""
                style={{ "--stagger": `${(i % 2) * 80}ms` }}
              >
                <div className="project-card__media">
                  <div className="project-card__zoom">
                    <Visual title={project.title} />
                  </div>
                </div>

                <div className="project-card__body">
                  <div className="project-card__meta mono">
                    <span className="project-card__kind">{project.kind}</span>
                    <span>{project.lang}</span>
                  </div>

                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__tag">{project.tag}</p>

                  <ul className="project-card__points">
                    {project.pts.slice(0, 3).map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>

                  <div className="project-card__tech">
                    {project.tech.map((t) => (
                      <span key={t} className="tag-chip">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="project-card__actions">
                    {project.live && (
                      <Btn
                        variant="primary"
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        arrow="&#8599;"
                      >
                        Live demo
                      </Btn>
                    )}
                    <Btn
                      variant={project.live ? "light" : "dark"}
                      href={project.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      arrow="&#8599;"
                    >
                      Source code
                    </Btn>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ================= LIVE GITHUB REPOS ================= */

export function GitHub() {
  const [data, setData] = useState(null);
  useReveal(data);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetch(`https://api.github.com/users/${GH_USER}`).then((r) =>
        r.ok ? r.json() : null,
      ),
      fetch(
        `https://api.github.com/users/${GH_USER}/repos?sort=updated&per_page=30`,
      ).then((r) => (r.ok ? r.json() : [])),
    ])
      .then(([user, repos]) => {
        if (!cancelled) {
          setData({
            user,
            repos: (Array.isArray(repos) ? repos : [])
              .filter((x) => !x.fork)
              .slice(0, 6),
          });
        }
      })
      .catch(() => {
        if (!cancelled) setData({ user: null, repos: [] });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const formatDate = (iso) =>
    new Date(iso).toLocaleDateString("en-IN", {
      month: "short",
      year: "numeric",
    });

  return (
    <section id="github" className="section section-canvas">
      <div className="container">
        <div className="github-head">
          <SectionHeader
            index="03"
            eyebrow="Open Source"
            title="Live from GitHub."
          />
          <div className="github-head__actions" data-reveal="">
            {data?.user && (
              <span className="github-count mono">
                {data.user.public_repos} Public Repos
              </span>
            )}
            <Btn
              variant="light"
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              arrow="&#8599;"
            >
              Open GitHub
            </Btn>
          </div>
        </div>

        <div className="github-grid">
          {!data &&
            [0, 1, 2].map((i) => (
              <div className="surface-card repo-card repo-card--skeleton" key={i}>
                <span />
                <span />
                <span />
              </div>
            ))}

          {data?.repos.map((repo, i) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card repo-card"
              data-reveal=""
              style={{ "--stagger": `${(i % 3) * 60}ms` }}
            >
              <div className="repo-card__top">
                <h3>{repo.name}</h3>
                <span aria-hidden="true">&#8599;</span>
              </div>
              <p>{repo.description || "Repository on GitHub."}</p>
              <div className="repo-card__meta mono">
                <span>{repo.language || "Code"}</span>
                <span>&#9733; {repo.stargazers_count}</span>
                <span>{formatDate(repo.pushed_at)}</span>
              </div>
            </a>
          ))}

          {data && !data.repos.length && (
            <p className="github-empty">
              Public repositories from GitHub will appear here when available.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

/* ================= EXPERIENCE & JOURNEY (STICKY STACK) ================= */

const JOURNEY_META = [
  {
    tone: "navy",
    dates: "2023 – 2026",
    location: "VNSGU · CGPA 7.45",
    badge: "BCA",
    bullets: [
      "Strong core in data structures, DBMS, OOP and software engineering",
      "Built academic PHP, MySQL and native Android projects",
    ],
  },
  {
    tone: "emerald",
    dates: "Nov 2025 – Jan 2026",
    location: "Chikhli, Gujarat · 120 hrs",
    badge: "UI/UX",
    bullets: [
      "Designed web interfaces and wireframes in Figma",
      "Implemented responsive website templates and layout systems",
    ],
  },
  {
    tone: "white",
    dates: "2024 – 2026",
    location: "Academic & Practical Builds",
    badge: "BUILD",
    bullets: [
      "Shipped News Portal (PHP/MySQL/AJAX) with admin workflows",
      "Built offline SQLite Android apps in Kotlin & Java",
    ],
  },
  {
    tone: "indigo",
    dates: "2026 – 2028",
    location: "Bardoli, Gujarat",
    badge: "MCA",
    bullets: [
      "Advancing full-stack architecture with React, Node.js and MongoDB",
      "Building real-time applications with Socket.IO and JWT auth",
    ],
  },
  {
    tone: "navy",
    dates: "2026 & Beyond",
    location: "Open to Internships & Roles",
    badge: "NEXT",
    bullets: [
      "Focused on clean, fast production web & Android engineering",
      "Ready to contribute to real-world product teams",
    ],
  },
];

export function Journey() {
  const stackRef = useRef(null);
  const cardRefs = useStickyStack(stackRef, JOURNEY.length);

  return (
    <section id="experience" className="section section-canvas">
      <div className="container">
        <SectionHeader
          index="04"
          eyebrow="Experience & Education"
          title="Journey so far."
          subtitle="Education, internship exposure, and hands-on engineering milestones."
        />

        <div className="sticky-stack" ref={stackRef}>
          {JOURNEY.map(([label, title, summary], i) => {
            const meta = JOURNEY_META[i] || JOURNEY_META[0];
            return (
              <article
                key={title}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={`stack-card stack-card--${meta.tone}`}
                style={{ "--stack-index": i }}
              >
                <div className="stack-card__content">
                  <div className="stack-card__eyebrow mono">
                    <span>0{i + 1}</span>
                    <span>&middot;</span>
                    <span>{label}</span>
                  </div>
                  <h3 className="stack-card__title">{title}</h3>
                  <div className="stack-card__meta mono">
                    <span>{meta.dates}</span>
                    <span>&bull;</span>
                    <span>{meta.location}</span>
                  </div>
                  <p className="stack-card__desc">{summary}</p>
                  <ul className="stack-card__list">
                    {meta.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>

                <div className="stack-card__visual" aria-hidden="true">
                  <div className="stack-card__badge">
                    <span className="mono">{meta.badge}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ================= CONTACT ================= */

export function Contact() {
  const [status, setStatus] = useState("idle");

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const json = await response.json();
      if (!response.ok || !json.ok) {
        throw new Error(json.error || "failed");
      }
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const directLinks = [
    ["Email", PROFILE.email, `mailto:${PROFILE.email}`, false],
    ["GitHub", "github.com/Amardip0", PROFILE.github, true],
    ["LinkedIn", "linkedin.com/in/amardip-chaudhari", PROFILE.linkedin, true],
    ["Resume", "Download PDF (ATS-friendly)", PROFILE.resume, "download"],
    ["Resume", "Download Word (.docx)", PROFILE.resumeDocx, "download"],
  ];

  return (
    <section id="contact" className="section section-canvas">
      <div className="container">
        <SectionHeader
          index="05"
          eyebrow="Contact"
          title="Let's start a conversation."
          subtitle="Open to internships, full-stack web projects, and Android development opportunities."
        />

        <div className="contact-grid">
          <div className="contact-links" data-reveal="">
            {directLinks.map(([label, value, href, mode]) => (
              <a
                key={`${label}-${value}`}
                href={href}
                className="surface-card contact-link-card"
                {...(mode === "download"
                  ? { download: true }
                  : mode
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
              >
                <div>
                  <span className="contact-link-card__label mono">{label}</span>
                  <strong className="contact-link-card__val">{value}</strong>
                </div>
                <span className="contact-link-card__arrow" aria-hidden="true">
                  &rarr;
                </span>
              </a>
            ))}
          </div>

          <form
            className="surface-card contact-form"
            onSubmit={handleSubmit}
            data-reveal=""
          >
            <div className="contact-form__head mono">Send a direct message</div>

            <label className="field">
              <span className="mono">Name</span>
              <input
                name="name"
                placeholder="Your name"
                required
                minLength={2}
                maxLength={100}
              />
            </label>

            <label className="field">
              <span className="mono">Email</span>
              <input
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                maxLength={200}
              />
            </label>

            <label className="field">
              <span className="mono">Message</span>
              <textarea
                name="message"
                placeholder="Tell me about your project or role"
                required
                minLength={5}
                maxLength={2000}
                rows={4}
              />
            </label>

            <input
              name="website"
              className="hp"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <Btn
              variant="primary"
              type="submit"
              disabled={status === "sending"}
              arrow="&rarr;"
            >
              {status === "sending" ? "Sending…" : "Send Message"}
            </Btn>

            {status === "sent" && (
              <p className="form-msg form-msg--ok">
                Thanks! Your message was saved. I&apos;ll reply soon.
              </p>
            )}
            {status === "error" && (
              <p className="form-msg form-msg--err">
                Couldn&apos;t send right now. Please email me directly at{" "}
                <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

/* ================= FOOTER (#0A0D12 OBSIDIAN) ================= */

export function Footer({ onJump }) {
  const handleJump = (e, id) => {
    e.preventDefault();
    onJump(id);
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__top">
          <div className="footer__status mono">
            <span className="status-dot" aria-hidden="true" />
            AVAILABLE FOR PROJECTS
          </div>
          <h2 className="footer__heading">Let&apos;s build something memorable.</h2>
          <div className="footer__cta-row">
            <a className="footer__email" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
            </a>
            <Btn
              variant="coral"
              href="#contact"
              arrow="&#8599;"
              onClick={(e) => handleJump(e, "contact")}
            >
              Start a Project
            </Btn>
          </div>
        </div>

        <div className="footer__nav-row">
          <nav className="footer__nav" aria-label="Footer">
            {NAV_ITEMS.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(e) => handleJump(e, id)}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="footer__social">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a href={PROFILE.resume} download>
              Resume
            </a>
          </div>
        </div>

        <div className="footer__watermark" aria-hidden="true">
          {PROFILE.name.toUpperCase()}
        </div>

        <div className="footer__bottom mono">
          <span>
            &copy; 2026 {PROFILE.name} {PROFILE.surname}
          </span>
          <span>{PROFILE.city}</span>
        </div>
      </div>
    </footer>
  );
}
