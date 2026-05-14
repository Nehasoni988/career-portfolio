import { useState, useEffect, useRef } from "react";

/* ─── DATA ─────────────────────────────────────────────────────────── */

const EXPERIENCE = [
  {
    company: "Proxima Systems Ltd",
    role: "Senior Software Engineer, Front-End",
    period: "Jul 2023 – Present",
    location: "Pune",
    projects: [
      {
        name: "AI Flow Mapper",
        type: "B2B SaaS",
        stack: ["React.js", "TypeScript", "JavaScript", "HTML5/CSS3"],
        points: [
          "Built the frontend architecture from scratch using React with component-based design, scalable state management, and performance optimization to support complex workflow visualization.",
          "Integrated OpenAI APIs to automate generation of complex workflows, enabling dynamic AI-assisted diagram creation.",
          "Implemented client-side caching and efficient data-fetching strategies to minimize redundant network requests in data-intensive views.",
          "Ensured high performance through React rendering optimizations, memoization, and component decomposition.",
        ],
      },
      {
        name: "SnippetSentry",
        type: "B2B SaaS",
        stack: ["Vue.js", "TypeScript", "GraphQL", "Jest", "Vite", "Pinia"],
        points: [
          "Owned the mono-repo microservices architecture of a production platform used by 20k+ active seats across 310+ customers, supporting multi-channel messaging (iMessage, WhatsApp, Android).",
          "Designed and built the complete admin and customer-facing dashboard with analytics views and RBAC-driven UI flows.",
          "Resolved rendering bottlenecks beyond ~1,000 concurrent users; implemented list virtualization to smoothly support 5,000+ concurrent users.",
          "Led migration from Vuex to Pinia, aligning with Vue 3 Composition API to simplify state logic and improve maintainability.",
          "Optimized data flow using GraphQL query batching and caching, reducing API latency for data-intensive dashboard views.",
          "Mentored a team of 4 frontend engineers, providing architectural guidance, code reviews, and best practices.",
        ],
      },
    ],
  },
  {
    company: "Ready Bytes Software Labs",
    role: "Software Engineer → Front-End",
    period: "May 2019 – Jul 2023",
    location: "Jaipur",
    projects: [
      {
        name: "WeResearch",
        type: "B2C Platform",
        stack: ["React.js", "Next.js", "Redux", "TypeScript"],
        points: [
          "Designed and led the frontend architecture of a research-focused SaaS platform using React.js, Next.js, and Redux.",
          "Implemented a modern UI paradigm with highly interactive, intuitive components that significantly improved workflow efficiency.",
        ],
      },
    ],
  },
];

const SKILLS = [
  {
    category: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
  },
  {
    category: "Frameworks",
    items: ["React.js", "Vue.js", "Next.js", "Nuxt.js"],
  },
  {
    category: "Styling & A11y",
    items: ["Tailwind CSS", "CSS Modules", "WCAG Accessibility"],
  },
  {
    category: "State & Data",
    items: ["Redux", "Pinia", "Zustand", "GraphQL", "REST APIs"],
  },
  { category: "Backend / BaaS", items: ["Supabase", "Firebase", "OpenAI API"] },
  {
    category: "Tooling & Infra",
    items: ["Vite", "Webpack", "Jest", "Docker", "CI/CD", "Vercel"],
  },
  {
    category: "Architecture",
    items: ["Micro-frontends", "SSR / SSG", "Component Libraries", "Mono-repo"],
  },
  {
    category: "CS Fundamentals",
    items: ["DSA", "OOPs", "DBMS", "LeetCode", "HackerRank"],
  },
];

const LINKS = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/nehasoni988/",
    icon: "linkedin",
  },
  { name: "GitHub", url: "https://github.com/Nehasoni988", icon: "github" },
  {
    name: "Stack Overflow",
    url: "https://stackoverflow.com/users/11834856/neha-soni",
    icon: "stackoverflow",
  },
  { name: "NPM", url: "https://www.npmjs.com/~nehasoni988", icon: "npm" },
];

const PROJECTS = [
  {
    name: "Multi Tenant Platform",
    description:
      "A role-based learning portal built as a frontend assignment. The app lets an Admin manage users and control which learning products each user can access. Regular users can browse their assigned products, explore channels, view PDFs, watch videos, and interact with an AI-powered chatbot that answers questions from the content.",
    github: "https://github.com/Nehasoni988/multi-tenant-platform",
    vercel: "https://multi-tenant-platform-by-neha-soni.vercel.app/",
    tech: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "@huggingface/transformers",
      "react-chatbotify",
    ],
    featured: true,
  },
  {
    name: "Vue Utter Content - NPM Package",
    description:
      "Developed a Vue-based speech-to-text NPM package that enables real-time voice transcription inside web applications. The package allows users to start and stop voice recording, instantly converts spoken words into editable text, and supports continuous note-taking workflows similar to modern AI chat and dictation tools.",
    github: "https://github.com/Nehasoni988/vue-utter-content",
    vercel: "https://www.npmjs.com/package/vue-utter-content",
    tech: ["Vue.js", "Vuetify", "NPM", "JavaScript", "CSS"],
    featured: true,
  },
  {
    name: "React Assembly End Game",
    description:
      "An interactive React-based game where users solve a grid-based puzzle by assembling elements correctly. This project demonstrates component-driven architecture, state management, and clean UI interactions.",
    github: "https://github.com/Nehasoni988/react-assembly-endgame",
    vercel: "https://damsharas-game.vercel.app/",
    tech: ["React.js", "CSS", "Vercel"],
    featured: true,
  },
  {
    name: "React Tenzies Game",
    description:
      "A fully playable browser-based implementation of the classic Tenzies dice game, built with React. The goal is simple: roll ten dice, hold the ones you want to keep, and keep rolling until all ten show the same number. The game tracks your roll count and elapsed time so you can compete against your own best.",
    github: "https://github.com/Nehasoni988/react-tenzies-game",
    vercel: "https://online-react-tenzies-game.vercel.app/",
    tech: ["React.js", "JavaScript", "CSS", "Vercel"],
    featured: true,
  },
  {
    name: "Vue Text Editor - NPM Package",
    description:
      "Built a reusable Vue-based NPM package that provides a plug-and-play rich text editor for web applications. The package can be easily integrated into existing projects, offering core editor features such as text formatting, content editing similar to a lightweight notepad-style editor.",
    github: "https://github.com/Nehasoni988/vue-editor-in-chief",
    vercel: "https://www.npmjs.com/package/vue-editor-in-chief",
    tech: ["Vue.js", "NPM", "JavaScript", "CSS"],
    featured: false,
  },
  {
    name: "Vuetify Text Editor - NPM Package",
    description:
      "Built a reusable Vue Vuetify based NPM package that provides a plug-and-play rich text editor for web applications. The package can be easily integrated into existing projects, offering core editor features such as text formatting, content editing similar to a lightweight notepad.",
    github: "https://github.com/Nehasoni988/vue-text-editor-fy",
    vercel: "https://www.npmjs.com/package/vue-text-editor-fy",
    tech: ["Vue.js", "Vuetify", "NPM", "JavaScript", "CSS"],
    featured: false,
  },

  {
    name: "AI Flow Mapper",
    description:
      "An interactive workflow builder powered by OpenAI. Users describe a process in plain English and the app generates a visual node-based diagram automatically. Built with React Flow for the canvas and OpenAI's API for generation.",
    github: "",
    vercel: "",
    tech: ["React.js", "TypeScript", "OpenAI API", "Tailwind CSS", "Vite"],
    featured: false,
  },
  {
    name: "SnippetSentry Dashboard",
    description:
      "Analytics and RBAC admin dashboard for a multi-channel messaging SaaS. Features real-time charts, virtualized data tables handling 5k+ rows, and role-based view control. Built on Vue 3 with Pinia for state management.",
    github: "",
    vercel: "",
    tech: ["Vue.js", "TypeScript", "GraphQL", "Pinia", "Jest", "Vite"],
    featured: false,
  },
  {
    name: "WeResearch",
    description:
      "A research-focused B2C SaaS platform with a modern, intuitive UI. Includes a rich-text editor, collaborative annotation, and server-side rendered public research pages for SEO. Built with Next.js and Redux.",
    github: "",
    vercel: "",
    tech: ["Next.js", "React.js", "Redux", "TypeScript", "SSR", "REST APIs"],
    featured: false,
  },
];

const NAV = ["About", "Projects", "Skills", "Experience", "Contact"];

/* ─── HOOKS ─────────────────────────────────────────────────────────── */

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function FadeIn({ children, delay = 0, style = {} }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(22px)",
        transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ─── ICONS ─────────────────────────────────────────────────────────── */

function Icon({ name, size = 20 }) {
  const defs = {
    github: {
      fill: true,
      d: "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z",
    },
    linkedin: {
      fill: false,
      d: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z",
    },
    stackoverflow: {
      fill: true,
      d: "M15.725 21v-6.827h2.268V23H1v-8.827h2.268V21h12.457zM5.857 18.73l.423-2.232 9.353 1.772-.422 2.232-9.354-1.772zm1.35-5.177l.84-2.098 8.683 3.473-.84 2.098-8.683-3.473zm2.574-4.775l1.24-1.847 7.51 5.046-1.24 1.847-7.51-5.046zm4.212-4.96l1.627-1.449 5.734 6.432-1.627 1.449-5.734-6.432z",
    },
    npm: {
      fill: true,
      d: "M0 0h24v24H0V0zm6.672 5.578H1.334v12.844h5.338V8.912h2.666v9.51H12V5.578H6.672zm5.328 0v12.844h5.334V8.912h2.666v9.51H22V5.578h-10z",
    },
    moon: { fill: false, d: "M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" },
    sun: {
      fill: false,
      d: "M12 8a4 4 0 100 8 4 4 0 000-8z M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41",
    },
    arrow: { fill: false, d: "M5 12h14M12 5l7 7-7 7" },
    menu: { fill: false, d: "M3 6h18M3 12h18M3 18h18" },
    close: { fill: false, d: "M18 6L6 18M6 6l12 12" },
    check: { fill: false, d: "M20 6L9 17l-5-5" },
    external: {
      fill: false,
      d: "M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3",
    },
    star: {
      fill: true,
      d: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
    },
  };
  const def = defs[name] || defs.arrow;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={def.fill ? "currentColor" : "none"}
      stroke={def.fill ? "none" : "currentColor"}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={def.d} />
    </svg>
  );
}

/* ─── NAV ────────────────────────────────────────────────────────────── */

function Nav({ dark, setDark }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("about");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = [
      "about",
      "experience",
      "projects",
      "skills",
      "contact",
    ].map((id) => document.getElementById(id));
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { threshold: 0.35 },
    );
    sections.forEach((s) => s && obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const goto = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <nav className={`nav${scrolled ? " nav--scrolled" : ""}`}>
        <button
          className="nav__logo"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          NS<span className="accent-text">.</span>
        </button>

        <div className="nav__links">
          {NAV.map((n) => (
            <button
              key={n}
              className={`nav__link${active === n.toLowerCase() ? " nav__link--active" : ""}`}
              onClick={() => goto(n.toLowerCase())}
            >
              {n}
            </button>
          ))}
        </div>

        <div className="nav__right">
          <button
            className="icon-btn"
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
          >
            <Icon name={dark ? "sun" : "moon"} size={18} />
          </button>
          <button
            className="icon-btn hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <Icon name={menuOpen ? "close" : "menu"} size={20} />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="mobile-menu">
          {NAV.map((n) => (
            <button
              key={n}
              className="mobile-menu__link"
              onClick={() => goto(n.toLowerCase())}
            >
              {n}
            </button>
          ))}
          <hr className="mobile-menu__divider" />
          {LINKS.map((l) => (
            <a
              key={l.name}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-menu__social"
            >
              <Icon name={l.icon} size={16} /> {l.name}
            </a>
          ))}
        </div>
      )}
    </>
  );
}

/* ─── HERO ───────────────────────────────────────────────────────────── */

function Hero() {
  const phrases = [
    "Senior Front-End Engineer",
    "Vue.js & React Specialist",
    "AI-Integrated UI Builder",
    "Performance & Scale Expert",
  ];
  const [displayed, setDisplayed] = useState("");
  const phraseIdx = useRef(0);
  const charIdx = useRef(0);
  const deleting = useRef(false);

  useEffect(() => {
    let t;
    const tick = () => {
      const phrase = phrases[phraseIdx.current];
      if (!deleting.current) {
        charIdx.current++;
        setDisplayed(phrase.slice(0, charIdx.current));
        if (charIdx.current === phrase.length) {
          deleting.current = true;
          t = setTimeout(tick, 2000);
          return;
        }
      } else {
        charIdx.current--;
        setDisplayed(phrase.slice(0, charIdx.current));
        if (charIdx.current === 0) {
          deleting.current = false;
          phraseIdx.current = (phraseIdx.current + 1) % phrases.length;
        }
      }
      t = setTimeout(tick, deleting.current ? 38 : 62);
    };
    t = setTimeout(tick, 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="about" className="hero">
      <div className="hero__dots" />
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__greeting anim" style={{ animationDelay: "0.1s" }}>
            👋 Hello, I'm
          </p>
          <h1 className="hero__name anim" style={{ animationDelay: "0.22s" }}>
            Neha Soni
          </h1>
          <p className="hero__role anim" style={{ animationDelay: "0.36s" }}>
            <span className="hero__typed">{displayed}</span>
            <span className="cursor" />
          </p>
          <p className="hero__bio anim" style={{ animationDelay: "0.5s" }}>
            6.5+ years crafting scalable, high-performance web applications with
            deep expertise in component-driven architectures, micro-frontends,
            SSR/SSG, and real-time systems. Passionate about accessibility,
            rendering performance, and growing great engineering teams.
          </p>
          <div className="hero__ctas anim" style={{ animationDelay: "0.63s" }}>
            <button
              className="btn btn--primary"
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Checkout My Work <Icon name="arrow" size={15} />
            </button>
            <a
              href="mailto:nehaswrankar988@gmail.com"
              className="btn btn--ghost"
            >
              Get in Touch
            </a>
          </div>
          <div
            className="hero__socials anim"
            style={{ animationDelay: "0.76s" }}
          >
            {LINKS.map((l) => (
              <a
                key={l.name}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                title={l.name}
              >
                <Icon name={l.icon} size={19} />
              </a>
            ))}
          </div>
        </div>

        <div className="hero__stats anim" style={{ animationDelay: "0.88s" }}>
          {[
            { n: "6.5+", label: "Years Experience" },
            { n: "4k+", label: "Stack Overflow Reputation" },
            { n: "5+", label: "Open Source Contributions" },
            { n: "15+", label: "Active Github Repositories" },
          ].map(({ n, label }) => (
            <div key={label} className="stat-card">
              <span className="stat-card__num">{n}</span>
              <span className="stat-card__label">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── SECTION HEADER ─────────────────────────────────────────────────── */

function SectionHeader({ eyebrow, title, sub }) {
  return (
    <FadeIn>
      <div className="sec-hdr">
        <span className="sec-hdr__eyebrow">{eyebrow}</span>
        <h2 className="sec-hdr__title">{title}</h2>
        {sub && <p className="sec-hdr__sub">{sub}</p>}
      </div>
    </FadeIn>
  );
}

/* ─── EXPERIENCE ─────────────────────────────────────────────────────── */

function Experience() {
  const [openMap, setOpenMap] = useState({});
  const toggle = (key) => setOpenMap((p) => ({ ...p, [key]: !p[key] }));

  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Where I've Worked"
          title="Work Experience"
          sub="A track record of building and scaling production-grade frontend systems."
        />

        <div className="timeline">
          {EXPERIENCE.map((job, ci) => (
            <FadeIn key={job.company} delay={ci * 0.1}>
              <div className="tl-item">
                <div className="tl-marker">
                  <div className="tl-dot" />
                  {ci < EXPERIENCE.length - 1 && <div className="tl-line" />}
                </div>
                <div className="tl-body">
                  <div className="exp-hdr">
                    <div>
                      <h3 className="exp-hdr__role">{job.role}</h3>
                      <span className="exp-hdr__company">{job.company}</span>
                      <span className="exp-hdr__loc"> · {job.location}</span>
                    </div>
                    <span className="exp-hdr__period">{job.period}</span>
                  </div>

                  {/* <div className="proj-list">
                    {job.projects.map((proj, pi) => {
                      const key = `${ci}-${pi}`;
                      const open = !!openMap[key];
                      return (
                        <div key={proj.name} className={`proj-card${open ? " proj-card--open" : ""}`}>
                          <button className="proj-card__top" onClick={() => toggle(key)}>
                            <div>
                              <span className="proj-card__name">{proj.name}</span>
                              <span className="proj-card__type">{proj.type}</span>
                            </div>
                            <span className={`chevron${open ? " chevron--open" : ""}`}>▾</span>
                          </button>
                          <div className="proj-card__tags">
                            {proj.stack.map((t) => <span key={t} className="tag">{t}</span>)}
                          </div>
                          {open && (
                            <ul className="proj-card__bullets">
                              {proj.points.map((p) => (
                                <li key={p}>
                                  <span className="bullet-check"><Icon name="check" size={13} /></span>
                                  <span>{p}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    })}
                  </div> */}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.05}>
          <div className="edu-card">
            <p className="edu-card__eyebrow">Education</p>
            <p className="edu-card__degree">B.Tech in Information Technology</p>
            <p className="edu-card__school">
              M.L.V.T. & Engineering College · RTU · Merit Rank 7th · 80.24%
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ─── PROJECTS ───────────────────────────────────────────────────────── */

function Projects() {
  const featured = PROJECTS.filter((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <SectionHeader
          eyebrow="What I Built"
          title="Projects"
          sub="Personal builds, side experiments, and open-source work — things I made because I wanted them to exist."
        />

        {/* Featured — 2-column large cards */}
        <div className="built-featured">
          {featured.map((p, i) => (
            <FadeIn key={p.name} delay={i * 0.08}>
              <div className="built-card built-card--featured">
                <div className="built-card__top">
                  <div className="built-card__badge">
                    <Icon name="star" size={11} /> Featured
                  </div>
                  <h3 className="built-card__name">{p.name}</h3>
                  <p className="built-card__desc">{p.description}</p>
                </div>
                <div>
                  <div className="built-card__tags">
                    {p.tech.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="built-card__links">
                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="built-link"
                      >
                        <Icon name="github" size={15} /> GitHub
                      </a>
                    )}
                    {p.vercel && (
                      <a
                        href={p.vercel}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="built-link built-link--live"
                      >
                        <Icon name="external" size={15} /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Rest — compact 3-column grid */}
        <div className="built-grid">
          {rest.map((p, i) => (
            <FadeIn key={p.name} delay={i * 0.07}>
              <div className="built-card built-card--compact">
                <div className="built-card__top">
                  <div className="built-card__compact-header">
                    <h3 className="built-card__name built-card__name--sm">
                      {p.name}
                    </h3>
                    <div className="built-card__icon-links">
                      {p.github && (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="icon-link-sm"
                          title="GitHub"
                        >
                          <Icon name="github" size={16} />
                        </a>
                      )}
                      {p.vercel && (
                        <a
                          href={p.vercel}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="icon-link-sm"
                          title="Live Demo"
                        >
                          <Icon name="external" size={16} />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="built-card__desc built-card__desc--sm">
                    {p.description}
                  </p>
                </div>
                <div className="built-card__tags">
                  {p.tech.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── SKILLS ─────────────────────────────────────────────────────────── */

function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <SectionHeader
          eyebrow="Technical Expertise"
          title="Skills & Tools"
          sub="Technologies and practices I use to build and ship great software."
        />
        <div className="skills-grid">
          {SKILLS.map((s, i) => (
            <FadeIn key={s.category} delay={i * 0.045}>
              <div className="skill-card">
                <p className="skill-card__cat">{s.category}</p>
                <div className="skill-card__tags">
                  {s.items.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CONTACT ────────────────────────────────────────────────────────── */

function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-inner">
        <FadeIn>
          <span className="sec-hdr__eyebrow">Get In Touch</span>
          <h2 className="sec-hdr__title contact__title">Let's Work Together</h2>
          <p className="sec-hdr__sub contact__sub">
            Open to senior / lead front-end roles, interesting collaborations,
            and conversations about performance, architecture, or growing great
            engineering teams.
          </p>
          <a
            href="mailto:nehaswrankar988@gmail.com"
            className="btn btn--primary contact__cta"
          >
            nehaswrankar988@gmail.com <Icon name="arrow" size={15} />
          </a>
          {/* <p className="contact__phone"></p> */}
          <div className="contact__pills">
            {LINKS.map((l) => (
              <a
                key={l.name}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="pill"
              >
                <Icon name={l.icon} size={15} /> {l.name}
              </a>
            ))}
          </div>
        </FadeIn>
      </div>

      <footer className="footer">
        <div className="container footer__row">
          <span>
            Designed & built by Neha Soni · {new Date().getFullYear()}
          </span>
          <span>Pune, India</span>
        </div>
      </footer>
    </section>
  );
}

/* ─── ROOT ───────────────────────────────────────────────────────────── */

export default function App() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(window.matchMedia("(prefers-color-scheme: dark)").matches);
  }, []);

  return (
    <div data-theme={dark ? "dark" : "light"}>
      <style>{CSS}</style>
      <Nav dark={dark} setDark={setDark} />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
    </div>
  );
}

/* ─── CSS ────────────────────────────────────────────────────────────── */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap');

/* Reset */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body { -webkit-font-smoothing: antialiased; }
a { text-decoration: none; color: inherit; }
button { border: none; background: none; cursor: pointer; font: inherit; }

/* Themes */
[data-theme="light"] {
  --bg:          #f8f7f4;
  --bg-alt:      #eeece8;
  --bg-card:     #ffffff;
  --text:        #18181b;
  --muted:       #71717a;
  --faint:       #a1a1aa;
  --border:      rgba(0,0,0,0.08);
  --border-md:   rgba(0,0,0,0.14);
  --accent:      #2563eb;
  --accent-lt:   rgba(37,99,235,0.08);
  --accent-hov:  #1d4ed8;
  --shadow-sm:   0 1px 3px rgba(0,0,0,0.06),0 4px 12px rgba(0,0,0,0.04);
  --shadow-md:   0 4px 20px rgba(0,0,0,0.09);
  --nav-bg:      rgba(248,247,244,0.88);
  --dot:         rgba(0,0,0,0.065);
}
[data-theme="dark"] {
  --bg:          #0f0f11;
  --bg-alt:      #161618;
  --bg-card:     #1c1c1f;
  --text:        #e4e4e7;
  --muted:       #a1a1aa;
  --faint:       #52525b;
  --border:      rgba(255,255,255,0.07);
  --border-md:   rgba(255,255,255,0.13);
  --accent:      #60a5fa;
  --accent-lt:   rgba(96,165,250,0.1);
  --accent-hov:  #93c5fd;
  --shadow-sm:   0 1px 3px rgba(0,0,0,0.28),0 4px 12px rgba(0,0,0,0.18);
  --shadow-md:   0 4px 20px rgba(0,0,0,0.35);
  --nav-bg:      rgba(15,15,17,0.9);
  --dot:         rgba(255,255,255,0.04);
}

[data-theme] {
  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  transition: background 0.3s, color 0.3s;
}

/* ── Layout ── */
.container {
  max-width: 1020px;
  margin: 0 auto;
  padding: 0 clamp(1.25rem, 5vw, 2.5rem);
}
.section { padding: clamp(4.5rem, 9vw, 7.5rem) 0; }
.section--alt { background: var(--bg-alt); }

/* ── Keyframes ── */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes blink { 50% { opacity: 0; } }

.anim {
  opacity: 0;
  animation: fadeUp 0.65s ease forwards;
}
.accent-text { color: var(--accent); }

/* ── Nav ── */
.nav {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 200;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 clamp(1.25rem, 5vw, 2.5rem);
  transition: background 0.3s, box-shadow 0.3s, backdrop-filter 0.3s;
}
.nav--scrolled {
  background: var(--nav-bg);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow: 0 1px 0 var(--border);
}
.nav__logo {
  font-family: 'DM Serif Display', serif;
  font-size: 1.3rem;
  color: var(--text);
  letter-spacing: -0.01em;
}
.nav__links { display: flex; gap: 2px; }
.nav__link {
  padding: 0.38rem 0.8rem;
  border-radius: 7px;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--muted);
  transition: color 0.2s, background 0.2s;
}
.nav__link:hover { color: var(--text); background: var(--accent-lt); }
.nav__link--active { color: var(--accent); background: var(--accent-lt); }
.nav__right { display: flex; align-items: center; gap: 4px; }
.icon-btn {
  width: 36px; height: 36px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 8px;
  color: var(--muted);
  transition: color 0.2s, background 0.2s;
}
.icon-btn:hover { color: var(--text); background: var(--accent-lt); }
.hamburger { display: none !important; }

@media (max-width: 640px) {
  .nav__links { display: none; }
  .hamburger  { display: flex !important; }
}

/* Mobile menu */
.mobile-menu {
  position: fixed;
  top: 60px; left: 0; right: 0;
  z-index: 199;
  background: var(--bg-card);
  border-bottom: 1px solid var(--border);
  padding: 0.75rem clamp(1.25rem, 5vw, 2.5rem);
  display: flex;
  flex-direction: column;
  gap: 2px;
  box-shadow: var(--shadow-md);
}
.mobile-menu__link {
  text-align: left;
  padding: 0.65rem 0.75rem;
  border-radius: 8px;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--text);
  transition: background 0.15s;
}
.mobile-menu__link:hover { background: var(--accent-lt); }
.mobile-menu__divider { height: 1px; background: var(--border); margin: 6px 0; border: none; }
.mobile-menu__social {
  display: flex; align-items: center; gap: 0.55rem;
  padding: 0.5rem 0.75rem;
  border-radius: 8px;
  font-size: 0.875rem;
  color: var(--muted);
  transition: color 0.2s, background 0.2s;
}
.mobile-menu__social:hover { color: var(--accent); background: var(--accent-lt); }

/* ── Hero ── */
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding-top: 60px;
  position: relative;
  overflow: hidden;
}
.hero__dots {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(var(--dot) 1.5px, transparent 1.5px);
  background-size: 30px 30px;
  mask-image: radial-gradient(ellipse 70% 70% at 50% 50%, black 20%, transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 70% 70% at 50% 50%, black 20%, transparent 100%);
  pointer-events: none;
}
.hero__inner {
  position: relative;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2.5rem;
  align-items: center;
  padding-top: clamp(3rem, 8vw, 5rem);
  padding-bottom: clamp(3rem, 8vw, 5rem);
}
@media (max-width: 760px) {
  .hero__inner { grid-template-columns: 1fr; }
  .hero__stats { display: grid !important; grid-template-columns: repeat(2,1fr) !important; flex-direction: unset !important; }
}
.hero__greeting { font-size: 0.9rem; font-weight: 500; color: var(--muted); margin-bottom: 0.5rem; }
.hero__name {
  font-family: 'DM Serif Display', serif;
  font-size: clamp(2.8rem, 7.5vw, 5.5rem);
  line-height: 1.04;
  letter-spacing: -0.02em;
  margin-bottom: 0.55rem;
}
.hero__role {
  font-size: clamp(1rem, 2.5vw, 1.2rem);
  font-weight: 600;
  color: var(--accent);
  min-height: 1.8rem;
  display: flex;
  align-items: center;
  gap: 2px;
  margin-bottom: 1.4rem;
}
.cursor {
  display: inline-block;
  width: 2px; height: 1.1em;
  background: var(--accent);
  margin-left: 1px;
  vertical-align: middle;
  animation: blink 1s step-end infinite;
}
.hero__bio {
  font-size: 1rem;
  line-height: 1.82;
  color: var(--muted);
  max-width: 540px;
  margin-bottom: 1.75rem;
}
.hero__ctas { display: flex; gap: 0.65rem; flex-wrap: wrap; margin-bottom: 1.75rem; }
.hero__socials { display: flex; gap: 0.4rem; }
.social-icon {
  width: 38px; height: 38px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 8px;
  border: 1px solid var(--border-md);
  color: var(--muted);
  transition: color 0.2s, border-color 0.2s, background 0.2s;
}
.social-icon:hover { color: var(--accent); border-color: var(--accent); background: var(--accent-lt); }
.hero__stats { display: flex; flex-direction: column; gap: 0.7rem; min-width: 185px; }
.stat-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1rem 1.2rem;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  gap: 3px;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.stat-card:hover { border-color: var(--accent); box-shadow: var(--shadow-md); }
.stat-card__num {
  font-family: 'DM Serif Display', serif;
  font-size: 1.8rem;
  color: var(--accent);
  line-height: 1;
}
.stat-card__label { font-size: 0.76rem; font-weight: 500; color: var(--muted); }

/* ── Buttons ── */
.btn {
  display: inline-flex; align-items: center; gap: 0.4rem;
  padding: 0.62rem 1.35rem;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  transition: all 0.2s;
  white-space: nowrap;
}
.btn--primary { background: var(--accent); color: #fff; }
.btn--primary:hover { background: var(--accent-hov); transform: translateY(-1px); box-shadow: 0 4px 14px rgba(37,99,235,0.28); }
.btn--ghost { background: transparent; color: var(--text); border: 1px solid var(--border-md); }
.btn--ghost:hover { border-color: var(--accent); color: var(--accent); background: var(--accent-lt); }

/* ── Section Header ── */
.sec-hdr { margin-bottom: 2.75rem; }
.sec-hdr__eyebrow {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 0.5rem;
}
.sec-hdr__title {
  font-family: 'DM Serif Display', serif;
  font-size: clamp(1.85rem, 4vw, 2.7rem);
  line-height: 1.1;
  letter-spacing: -0.01em;
  margin-bottom: 0.7rem;
}
.sec-hdr__sub { font-size: 0.975rem; color: var(--muted); line-height: 1.78; max-width: 500px; }

/* ── Tag ── */
.tag {
  display: inline-block;
  padding: 3px 9px;
  border-radius: 5px;
  font-size: 0.71rem;
  font-weight: 500;
  background: var(--accent-lt);
  color: var(--accent);
}

/* ── Timeline ── */
.timeline { display: flex; flex-direction: column; margin-bottom: 2.25rem; }
.tl-item { display: flex; gap: 1.25rem; }
.tl-marker { display: flex; flex-direction: column; align-items: center; padding-top: 5px; flex-shrink: 0; }
.tl-dot { width: 12px; height: 12px; border-radius: 50%; background: var(--accent); flex-shrink: 0; box-shadow: 0 0 0 3px var(--accent-lt); }
.tl-line { flex: 1; width: 1px; background: var(--border-md); margin: 8px 0; min-height: 36px; }
.tl-body { flex: 1; padding-bottom: 2.75rem; }
.exp-hdr { display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 1.1rem; }
.exp-hdr__role { font-family: 'DM Serif Display', serif; font-size: 1.3rem; margin-bottom: 0.2rem; }
.exp-hdr__company { font-size: 0.875rem; font-weight: 600; color: var(--accent); }
.exp-hdr__loc { font-size: 0.875rem; color: var(--muted); }
.exp-hdr__period { font-size: 0.78rem; color: var(--faint); font-weight: 500; white-space: nowrap; padding-top: 3px; }

/* Project accordion */
.proj-list { display: flex; flex-direction: column; gap: 0.65rem; }
.proj-card {
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--bg-card);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.proj-card--open, .proj-card:hover { border-color: var(--accent); }
.proj-card__top {
  display: flex; align-items: center; justify-content: space-between;
  width: 100%; padding: 0.9rem 1.1rem;
  text-align: left; gap: 0.5rem;
}
.proj-card__name { display: block; font-weight: 600; font-size: 0.92rem; margin-bottom: 2px; }
.proj-card__type { font-size: 0.72rem; color: var(--muted); font-weight: 500; }
.chevron { color: var(--faint); font-size: 1rem; transition: transform 0.25s; flex-shrink: 0; }
.chevron--open { transform: rotate(180deg); }
.proj-card__tags { display: flex; flex-wrap: wrap; gap: 0.35rem; padding: 0 1.1rem 0.8rem; }
.proj-card__bullets {
  list-style: none;
  border-top: 1px solid var(--border);
  padding: 0.9rem 1.1rem 1rem;
  display: flex; flex-direction: column; gap: 0.6rem;
}
.proj-card__bullets li { display: flex; gap: 0.55rem; font-size: 0.875rem; color: var(--muted); line-height: 1.7; }
.bullet-check { color: var(--accent); flex-shrink: 0; margin-top: 3px; }

/* Education */
.edu-card {
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--bg-card);
  padding: 1.4rem 1.6rem;
  box-shadow: var(--shadow-sm);
}
.edu-card__eyebrow { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); margin-bottom: 0.45rem; }
.edu-card__degree { font-family: 'DM Serif Display', serif; font-size: 1.15rem; margin-bottom: 0.25rem; }
.edu-card__school { font-size: 0.85rem; color: var(--muted); }

/* ── Projects / What I Built ── */
.built-featured {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(420px, 1fr));
  gap: 1.1rem;
  margin-bottom: 1.1rem;
}
@media (max-width: 560px) {
  .built-featured { grid-template-columns: 1fr; }
}
.built-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1rem;
}
@media (max-width: 560px) {
  .built-grid { grid-template-columns: 1fr; }
}
.built-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 14px;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;
}
.built-card:hover {
  border-color: var(--accent);
  box-shadow: var(--shadow-md);
  transform: translateY(-3px);
}
.built-card--featured { padding: 1.6rem 1.75rem; }
.built-card--compact  { padding: 1.25rem 1.4rem; }
.built-card__top { flex: 1; margin-bottom: 1.1rem; }
.built-card__badge {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
  background: var(--accent-lt);
  border-radius: 999px;
  padding: 3px 10px;
  margin-bottom: 0.85rem;
}
.built-card__name {
  font-family: 'DM Serif Display', serif;
  font-size: 1.25rem;
  line-height: 1.2;
  margin-bottom: 0.6rem;
  color: var(--text);
}
.built-card__name--sm {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.95rem;
  font-weight: 700;
  margin-bottom: 0;
}
.built-card__desc {
  font-size: 0.9rem;
  line-height: 1.72;
  color: var(--muted);
}
.built-card__desc--sm {
  font-size: 0.84rem;
  margin-top: 0.45rem;
}
.built-card__tags { display: flex; flex-wrap: wrap; gap: 0.35rem; margin-bottom: 1rem; }
.built-card--compact .built-card__tags { margin-bottom: 0; }
.built-card__links { display: flex; gap: 0.6rem; flex-wrap: wrap; }
.built-link {
  display: inline-flex; align-items: center; gap: 0.35rem;
  padding: 0.42rem 1rem;
  border-radius: 7px;
  font-size: 0.82rem;
  font-weight: 600;
  border: 1px solid var(--border-md);
  color: var(--text);
  background: transparent;
  transition: all 0.18s;
}
.built-link:hover { border-color: var(--accent); color: var(--accent); background: var(--accent-lt); }
.built-link--live {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
}
.built-link--live:hover { background: var(--accent-hov); border-color: var(--accent-hov); color: #fff; }
.built-card__compact-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.1rem;
}
.built-card__icon-links { display: flex; gap: 0.3rem; flex-shrink: 0; }
.icon-link-sm {
  width: 30px; height: 30px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 7px;
  color: var(--muted);
  border: 1px solid var(--border);
  transition: color 0.18s, border-color 0.18s, background 0.18s;
}
.icon-link-sm:hover { color: var(--accent); border-color: var(--accent); background: var(--accent-lt); }

/* ── Skills ── */
.skills-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(215px, 1fr)); gap: 0.9rem; }
.skill-card {
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--bg-card);
  padding: 1.1rem 1.3rem;
  box-shadow: var(--shadow-sm);
  transition: border-color 0.2s, box-shadow 0.2s;
}
.skill-card:hover { border-color: var(--accent); box-shadow: var(--shadow-md); }
.skill-card__cat { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); margin-bottom: 0.65rem; }
.skill-card__tags { display: flex; flex-wrap: wrap; gap: 0.35rem; }

/* ── Contact ── */
.contact-section { padding-bottom: 0 !important; }
.contact-inner {
  padding-top: clamp(4.5rem, 9vw, 7.5rem);
  padding-bottom: clamp(4rem, 7vw, 6rem);
  text-align: center;
}
.contact__title { max-width: 100%; }
.contact__sub { max-width: 460px; margin: 0 auto 2rem; }
.contact__cta { font-size: 0.95rem; padding: 0.75rem 1.75rem; }
.contact__phone { margin-top: 0.65rem; font-size: 0.875rem; color: var(--muted); }
.contact__pills { display: flex; justify-content: center; flex-wrap: wrap; gap: 0.55rem; margin-top: 2.25rem; }
.pill {
  display: inline-flex; align-items: center; gap: 0.45rem;
  padding: 0.45rem 1rem;
  border-radius: 999px;
  border: 1px solid var(--border-md);
  font-size: 0.83rem; font-weight: 500;
  color: var(--muted);
  transition: all 0.2s;
}
.pill:hover { color: var(--accent); border-color: var(--accent); background: var(--accent-lt); }

/* Footer */
.footer { border-top: 1px solid var(--border); background: var(--bg-alt); }
.footer__row {
  display: flex; justify-content: space-between; align-items: center;
  flex-wrap: wrap; gap: 0.4rem;
  padding-top: 1.1rem; padding-bottom: 1.1rem;
  font-size: 0.78rem; color: var(--faint);
}
`;
