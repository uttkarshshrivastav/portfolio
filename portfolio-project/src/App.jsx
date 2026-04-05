import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Skills", "Projects", "Education", "Contact"];

const SKILLS = {
  Languages: ["C++", "JavaScript", "Python"],
  Frameworks: ["MERN Stack", "LangChain", "LangGraph", "PyTorch"],
  "AI / ML": ["Deep Learning", "CNN Architectures", "Agentic AI Workflows"],
  Web3: ["Blockchain Systems", "Decentralized Apps", "Web3 Infrastructure"],
};

const PROJECTS = [
  {
    title: "BlockEstate",
    desc: "A blockchain-based real estate platform enabling decentralized property transactions. Built on Web3 infrastructure with smart contract integration.",
    tags: ["Web3", "Blockchain", "Solidity", "React"],
    link: "https://github.com/uttkarshshrivastav/BlockEstate",
    accent: "#00d4aa",
  },
  {
    title: "NoSleepDrive",
    desc: "An AI-powered drowsiness detection system using deep learning and CNN architectures to improve driver safety in real time.",
    tags: ["Deep Learning", "CNN", "Python", "PyTorch"],
    link: "https://github.com/uttkarshshrivastav/NoSleepDrive",
    accent: "#f97316",
  },
];

const INTERESTS = ["Geopolitics", "Philosophy", "Music", "Tech Exploration"];

export default function Portfolio() {
  const [active, setActive] = useState("About");
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState({});
  const sectionRefs = useRef({});

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible((v) => ({ ...v, [e.target.id]: true }));
            setActive(
              e.target.id.charAt(0).toUpperCase() + e.target.id.slice(1)
            );
          }
        });
      },
      { threshold: 0.25 }
    );
    Object.values(sectionRefs.current).forEach((r) => r && observer.observe(r));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const setRef = (id) => (el) => {
    sectionRefs.current[id] = el;
  };

  return (
    <div style={styles.root}>
      <style>{css}</style>

      {/* NAVBAR */}
      <nav style={{ ...styles.nav, ...(scrolled ? styles.navScrolled : {}) }}>
        <span style={styles.logo}>
          US<span style={{ color: "#00d4aa" }}>.</span>
        </span>
        <div style={styles.navLinks}>
          {NAV_LINKS.map((l) => (
            <button
              key={l}
              onClick={() => scrollTo(l)}
              style={{
                ...styles.navBtn,
                ...(active === l ? styles.navBtnActive : {}),
              }}
            >
              {l}
            </button>
          ))}
          <a
            href="https://github.com/uttkarshshrivastav"
            target="_blank"
            rel="noreferrer"
            style={styles.navCta}
          >
            GitHub
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section id="about" ref={setRef("about")} style={styles.hero}>
        <div style={styles.heroBg} aria-hidden />
        <div style={styles.heroContent} className="fade-up">
          <div style={styles.badge}>
            <span style={styles.dot} /> IIT Roorkee · Batch 2025–2030
          </div>
          <h1 style={styles.heroName}>
            Uttkarsh<br />
            <span style={styles.heroNameAccent}>Shrivastav</span>
          </h1>
          <p style={styles.heroTagline}>
            Web3 Builder · AI/ML Engineer · Blockchain Developer
          </p>
          <p style={styles.heroDesc}>
            I build at the intersection of decentralized systems and intelligent
            agents — crafting Web3 infrastructure, agentic AI workflows, and
            deep learning models that push the boundary of what software can do.
          </p>
          <div style={styles.heroActions}>
            <button onClick={() => scrollTo("Projects")} style={styles.btnPrimary}>
              View Projects
            </button>
            <a
              href="https://www.linkedin.com/in/uttkarsh-shrivastav-a34b8a400/"
              target="_blank"
              rel="noreferrer"
              style={styles.btnOutline}
            >
              LinkedIn
            </a>
          </div>
          <div style={styles.heroChips}>
            {["MDG Space Member", "ETHOnline Hackathon", "Open Agents Track"].map((t) => (
              <span key={t} style={styles.heroChip}>{t}</span>
            ))}
          </div>
        </div>
        <div style={styles.heroVisual} className="fade-in-slow">
          <div style={styles.orb1} />
          <div style={styles.orb2} />
          <div style={styles.gridOverlay} />
          <div style={styles.codeCard}>
            <span style={styles.codeLine}>
              <span style={{ color: "#00d4aa" }}>const</span>{" "}
              <span style={{ color: "#a78bfa" }}>agent</span>{" "}
              <span style={{ color: "#e2e8f0" }}>=</span>{" "}
              <span style={{ color: "#f97316" }}>new</span>{" "}
              <span style={{ color: "#60a5fa" }}>AgentWorkflow</span>
              <span style={{ color: "#e2e8f0" }}>()</span>
            </span>
            <span style={styles.codeLine}>
              <span style={{ color: "#a78bfa" }}>agent</span>
              <span style={{ color: "#e2e8f0" }}>.</span>
              <span style={{ color: "#60a5fa" }}>deploy</span>
              <span style={{ color: "#e2e8f0" }}>(</span>
              <span style={{ color: "#f97316" }}>'web3'</span>
              <span style={{ color: "#e2e8f0" }}>)</span>
            </span>
            <span style={styles.codeComment}>// building the future</span>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        ref={setRef("skills")}
        style={styles.section}
        className={visible["skills"] ? "section-visible" : "section-hidden"}
      >
        <div style={styles.sectionInner}>
          <h2 style={styles.sectionTitle}>
            Technical <span style={{ color: "#00d4aa" }}>Skills</span>
          </h2>
          <p style={styles.sectionSub}>
            Intermediate to advanced proficiency across languages, frameworks, and AI systems.
          </p>
          <div style={styles.skillsGrid}>
            {Object.entries(SKILLS).map(([cat, items]) => (
              <div key={cat} style={styles.skillCard} className="card-hover">
                <div style={styles.skillCat}>{cat}</div>
                <div style={styles.skillItems}>
                  {items.map((s) => (
                    <span key={s} style={styles.skillPill}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        ref={setRef("projects")}
        style={{ ...styles.section, background: "#0a0f1e" }}
        className={visible["projects"] ? "section-visible" : "section-hidden"}
      >
        <div style={styles.sectionInner}>
          <h2 style={styles.sectionTitle}>
            Featured <span style={{ color: "#00d4aa" }}>Projects</span>
          </h2>
          <p style={styles.sectionSub}>
            Real-world builds spanning blockchain, deep learning, and AI safety.
          </p>
          <div style={styles.projectsGrid}>
            {PROJECTS.map((p) => (
              <div key={p.title} style={styles.projectCard} className="card-hover">
                <div
                  style={{ ...styles.projectAccentBar, background: p.accent }}
                />
                <div style={styles.projectContent}>
                  <h3 style={styles.projectTitle}>{p.title}</h3>
                  <p style={styles.projectDesc}>{p.desc}</p>
                  <div style={styles.projectTags}>
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        style={{ ...styles.projectTag, borderColor: p.accent + "44", color: p.accent }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    style={{ ...styles.projectLink, color: p.accent }}
                  >
                    View on GitHub →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section
        id="education"
        ref={setRef("education")}
        style={styles.section}
        className={visible["education"] ? "section-visible" : "section-hidden"}
      >
        <div style={styles.sectionInner}>
          <h2 style={styles.sectionTitle}>
            Education &amp; <span style={{ color: "#00d4aa" }}>Activities</span>
          </h2>
          <div style={styles.timeline}>
            {[
              {
                year: "2025 – 2030",
                title: "B.Tech — IIT Roorkee",
                sub: "Indian Institute of Technology Roorkee",
                highlight: true,
                note: "Member of MDG Space · Participated in Merge Conflict 2026",
              },
              {
                year: "2025",
                title: "Class XII",
                sub: "82.8% — Faridabad Model School",
                highlight: false,
                note: "",
              },
              {
                year: "2023",
                title: "Class X",
                sub: "92.8% — Faridabad Model School",
                highlight: false,
                note: "",
              },
            ].map((e, i) => (
              <div key={i} style={styles.timelineItem}>
                <div style={styles.timelineLeft}>
                  <span style={styles.timelineYear}>{e.year}</span>
                  <div
                    style={{
                      ...styles.timelineDot,
                      ...(e.highlight ? styles.timelineDotActive : {}),
                    }}
                  />
                </div>
                <div style={{ ...styles.timelineCard, ...(e.highlight ? styles.timelineCardActive : {}) }}>
                  <div style={styles.timelineTitle}>{e.title}</div>
                  <div style={styles.timelineSub}>{e.sub}</div>
                  {e.note && <div style={styles.timelineNote}>{e.note}</div>}
                </div>
              </div>
            ))}
          </div>

          <div style={styles.interestsWrap}>
            <div style={styles.interestsLabel}>Beyond Code</div>
            <div style={styles.interestsPills}>
              {INTERESTS.map((i) => (
                <span key={i} style={styles.interestPill}>{i}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        ref={setRef("contact")}
        style={{ ...styles.section, background: "#060b17", paddingBottom: "5rem" }}
        className={visible["contact"] ? "section-visible" : "section-hidden"}
      >
        <div style={{ ...styles.sectionInner, textAlign: "center" }}>
          <h2 style={styles.sectionTitle}>
            Get In <span style={{ color: "#00d4aa" }}>Touch</span>
          </h2>
          <p style={{ ...styles.sectionSub, maxWidth: 520, margin: "0 auto 2.5rem" }}>
            I'm actively looking for collaborators on Web3 and AI projects.
            Reach out on any platform below — let's build something.
          </p>
          <div style={styles.contactLinks}>
            {[
              { label: "GitHub", href: "https://github.com/uttkarshshrivastav", icon: "⌥" },
              { label: "LinkedIn", href: "https://www.linkedin.com/in/uttkarsh-shrivastav-a34b8a400/", icon: "⧉" },
              { label: "BlockEstate", href: "https://github.com/uttkarshshrivastav/BlockEstate", icon: "⬡" },
              { label: "NoSleepDrive", href: "https://github.com/uttkarshshrivastav/NoSleepDrive", icon: "◎" },
            ].map((c) => (
              <a key={c.label} href={c.href} target="_blank" rel="noreferrer" style={styles.contactCard}>
                <span style={styles.contactIcon}>{c.icon}</span>
                <span style={styles.contactLabel}>{c.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer style={styles.footer}>
        <span style={{ color: "#475569" }}>
          © 2026 Uttkarsh Shrivastav · IIT Roorkee
        </span>
        <span style={{ color: "#00d4aa", fontSize: 12 }}>
          ETHOnline · OpenAgents Hackathon
        </span>
      </footer>
    </div>
  );
}

const styles = {
  root: {
    fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
    background: "#060b17",
    color: "#e2e8f0",
    minHeight: "100vh",
    overflowX: "hidden",
    maxWidth: "100vw",
    margin: 0,
    padding: 0,
  },
  nav: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0.6rem 2rem",
    transition: "background 0.3s, backdrop-filter 0.3s, border-bottom 0.3s",
  },
  navScrolled: {
    background: "rgba(6,11,23,0.92)",
    backdropFilter: "blur(16px)",
    borderBottom: "1px solid rgba(0,212,170,0.1)",
  },
  logo: {
    fontSize: 18,
    fontWeight: 700,
    letterSpacing: "-0.5px",
    color: "#e2e8f0",
    fontFamily: "'Space Grotesk', monospace",
  },
  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: 4,
  },
  navBtn: {
    background: "none",
    border: "none",
    color: "#94a3b8",
    fontSize: 14,
    cursor: "pointer",
    padding: "6px 14px",
    borderRadius: 8,
    transition: "color 0.2s, background 0.2s",
  },
  navBtnActive: {
    color: "#00d4aa",
    background: "rgba(0,212,170,0.08)",
  },
  navCta: {
    marginLeft: 8,
    padding: "7px 18px",
    border: "1px solid rgba(0,212,170,0.5)",
    borderRadius: 8,
    color: "#00d4aa",
    fontSize: 13,
    fontWeight: 600,
    textDecoration: "none",
    transition: "background 0.2s",
  },
  hero: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "6rem 2.5rem 4rem",
    position: "relative",
    overflow: "hidden",
    gap: "2rem",
  },
  heroBg: {
    position: "absolute",
    inset: 0,
    background:
      "radial-gradient(ellipse 80% 60% at 70% 50%, rgba(0,212,170,0.07) 0%, transparent 70%), radial-gradient(ellipse 50% 80% at 20% 80%, rgba(99,102,241,0.08) 0%, transparent 60%)",
    pointerEvents: "none",
  },
  heroContent: {
    flex: "0 0 54%",
    maxWidth: 580,
    position: "relative",
    zIndex: 1,
  },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    background: "rgba(0,212,170,0.08)",
    border: "1px solid rgba(0,212,170,0.25)",
    borderRadius: 100,
    padding: "5px 16px",
    fontSize: 13,
    color: "#00d4aa",
    marginBottom: "1.5rem",
    fontWeight: 500,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: "50%",
    background: "#00d4aa",
    display: "inline-block",
    animation: "pulse 2s infinite",
  },
  heroName: {
    fontSize: "clamp(2.8rem, 6vw, 5rem)",
    fontWeight: 800,
    lineHeight: 1.05,
    margin: "0 0 0.5rem",
    color: "#f1f5f9",
    fontFamily: "'Space Grotesk', sans-serif",
    letterSpacing: "-2px",
  },
  heroNameAccent: {
    color: "#00d4aa",
  },
  heroTagline: {
    fontSize: 17,
    color: "#64748b",
    fontWeight: 500,
    margin: "0 0 1.2rem",
    letterSpacing: "0.3px",
  },
  heroDesc: {
    fontSize: 16,
    color: "#94a3b8",
    lineHeight: 1.75,
    margin: "0 0 2rem",
    maxWidth: 500,
  },
  heroActions: {
    display: "flex",
    gap: 12,
    marginBottom: "1.5rem",
    flexWrap: "wrap",
  },
  btnPrimary: {
    background: "#00d4aa",
    color: "#060b17",
    border: "none",
    padding: "12px 28px",
    borderRadius: 10,
    fontWeight: 700,
    fontSize: 15,
    cursor: "pointer",
    transition: "transform 0.15s, box-shadow 0.15s",
    boxShadow: "0 0 24px rgba(0,212,170,0.25)",
  },
  btnOutline: {
    background: "transparent",
    color: "#e2e8f0",
    border: "1px solid rgba(255,255,255,0.2)",
    padding: "12px 28px",
    borderRadius: 10,
    fontWeight: 600,
    fontSize: 15,
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    transition: "border-color 0.2s, color 0.2s",
  },
  heroChips: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
  },
  heroChip: {
    fontSize: 12,
    background: "rgba(99,102,241,0.12)",
    border: "1px solid rgba(99,102,241,0.3)",
    color: "#a5b4fc",
    padding: "4px 12px",
    borderRadius: 100,
    fontWeight: 500,
  },
  heroVisual: {
    flex: "0 0 40%",
    position: "relative",
    minHeight: 320,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  orb1: {
    position: "absolute",
    width: 280,
    height: 280,
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(0,212,170,0.18) 0%, transparent 70%)",
    top: "10%",
    left: "10%",
    animation: "float 6s ease-in-out infinite",
  },
  orb2: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)",
    bottom: "10%",
    right: "10%",
    animation: "float 8s ease-in-out infinite reverse",
  },
  gridOverlay: {
    position: "absolute",
    inset: 0,
    backgroundImage:
      "linear-gradient(rgba(0,212,170,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,170,0.05) 1px, transparent 1px)",
    backgroundSize: "40px 40px",
    borderRadius: 16,
  },
  codeCard: {
    position: "relative",
    background: "rgba(10,15,30,0.85)",
    border: "1px solid rgba(0,212,170,0.2)",
    borderRadius: 14,
    padding: "1.5rem 2rem",
    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
    fontSize: 14,
    display: "flex",
    flexDirection: "column",
    gap: 6,
    backdropFilter: "blur(12px)",
    zIndex: 1,
    minWidth: 300,
    boxShadow: "0 0 60px rgba(0,212,170,0.1)",
  },
  codeLine: {
    display: "block",
    lineHeight: 2,
  },
  codeComment: {
    color: "#4a5568",
    fontSize: 13,
    marginTop: 4,
  },
  section: {
    padding: "5rem 2.5rem",
    background: "#060b17",
  },
  sectionInner: {
    maxWidth: 1000,
    margin: "0 auto",
  },
  sectionTitle: {
    fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)",
    fontWeight: 800,
    fontFamily: "'Space Grotesk', sans-serif",
    letterSpacing: "-1px",
    marginBottom: "0.5rem",
    color: "#f1f5f9",
  },
  sectionSub: {
    color: "#64748b",
    fontSize: 16,
    marginBottom: "2.5rem",
  },
  skillsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 16,
  },
  skillCard: {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 14,
    padding: "1.25rem 1.5rem",
    transition: "border-color 0.25s, transform 0.25s",
  },
  skillCat: {
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#00d4aa",
    marginBottom: "0.75rem",
  },
  skillItems: {
    display: "flex",
    flexWrap: "wrap",
    gap: 6,
  },
  skillPill: {
    fontSize: 13,
    background: "rgba(0,212,170,0.07)",
    border: "1px solid rgba(0,212,170,0.15)",
    color: "#cbd5e1",
    padding: "4px 11px",
    borderRadius: 100,
  },
  projectsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: 20,
  },
  projectCard: {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 16,
    overflow: "hidden",
    transition: "transform 0.25s, border-color 0.25s",
  },
  projectAccentBar: {
    height: 4,
    width: "100%",
  },
  projectContent: {
    padding: "1.5rem",
  },
  projectTitle: {
    fontSize: 20,
    fontWeight: 700,
    fontFamily: "'Space Grotesk', sans-serif",
    color: "#f1f5f9",
    margin: "0 0 0.5rem",
  },
  projectDesc: {
    color: "#94a3b8",
    fontSize: 14,
    lineHeight: 1.7,
    margin: "0 0 1rem",
  },
  projectTags: {
    display: "flex",
    flexWrap: "wrap",
    gap: 6,
    marginBottom: "1rem",
  },
  projectTag: {
    fontSize: 12,
    border: "1px solid",
    padding: "3px 10px",
    borderRadius: 100,
    fontWeight: 500,
  },
  projectLink: {
    fontSize: 13,
    fontWeight: 600,
    textDecoration: "none",
    display: "inline-block",
    transition: "letter-spacing 0.2s",
  },
  timeline: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    marginBottom: "3rem",
  },
  timelineItem: {
    display: "flex",
    gap: 20,
    alignItems: "flex-start",
  },
  timelineLeft: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 6,
    minWidth: 90,
    paddingTop: 4,
  },
  timelineYear: {
    fontSize: 12,
    color: "#64748b",
    fontWeight: 600,
    fontFamily: "monospace",
    textAlign: "center",
  },
  timelineDot: {
    width: 10,
    height: 10,
    borderRadius: "50%",
    background: "#334155",
    border: "2px solid #1e293b",
    marginTop: 2,
  },
  timelineDotActive: {
    background: "#00d4aa",
    border: "2px solid rgba(0,212,170,0.4)",
    boxShadow: "0 0 10px rgba(0,212,170,0.5)",
  },
  timelineCard: {
    flex: 1,
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 12,
    padding: "1rem 1.25rem",
  },
  timelineCardActive: {
    border: "1px solid rgba(0,212,170,0.25)",
    background: "rgba(0,212,170,0.04)",
  },
  timelineTitle: {
    fontSize: 16,
    fontWeight: 700,
    color: "#f1f5f9",
    marginBottom: 2,
  },
  timelineSub: {
    fontSize: 13,
    color: "#94a3b8",
  },
  timelineNote: {
    fontSize: 12,
    color: "#00d4aa",
    marginTop: 6,
    opacity: 0.8,
  },
  interestsWrap: {
    borderTop: "1px solid rgba(255,255,255,0.06)",
    paddingTop: "2rem",
  },
  interestsLabel: {
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    color: "#475569",
    fontWeight: 700,
    marginBottom: "0.75rem",
  },
  interestsPills: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
  },
  interestPill: {
    fontSize: 13,
    background: "rgba(99,102,241,0.08)",
    border: "1px solid rgba(99,102,241,0.2)",
    color: "#a5b4fc",
    padding: "5px 14px",
    borderRadius: 100,
  },
  contactLinks: {
    display: "flex",
    flexWrap: "wrap",
    gap: 14,
    justifyContent: "center",
  },
  contactCard: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 8,
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 14,
    padding: "1.5rem 2rem",
    textDecoration: "none",
    transition: "border-color 0.2s, transform 0.2s",
    minWidth: 120,
  },
  contactIcon: {
    fontSize: 24,
    color: "#00d4aa",
  },
  contactLabel: {
    fontSize: 13,
    color: "#94a3b8",
    fontWeight: 500,
  },
  footer: {
    borderTop: "1px solid rgba(255,255,255,0.05)",
    padding: "1.5rem 2.5rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: 13,
    background: "#060b17",
    flexWrap: "wrap",
    gap: 8,
  },
};

const css = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700;800&family=DM+Sans:wght@400;500;600&family=JetBrains+Mono&display=swap');

* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { margin: 0; padding: 0; overflow-x: hidden; width: 100%; }

.fade-up {
  animation: fadeUp 0.9s cubic-bezier(0.22,1,0.36,1) forwards;
}

.fade-in-slow {
  animation: fadeIn 1.4s ease forwards 0.3s;
  opacity: 0;
}

.section-hidden {
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}

.section-visible {
  opacity: 1;
  transform: translateY(0);
  transition: opacity 0.7s ease, transform 0.7s ease;
}

.card-hover:hover {
  transform: translateY(-4px);
  border-color: rgba(0,212,170,0.25) !important;
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(32px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-18px); }
}

@keyframes pulse {
  0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(0,212,170,0.4); }
  50% { opacity: 0.8; box-shadow: 0 0 0 5px rgba(0,212,170,0); }
}

a[style*="btnOutline"]:hover, nav a:hover {
  background: rgba(0,212,170,0.08);
}

@media (max-width: 768px) {
  section[style] { padding: 3rem 1.25rem !important; }
  nav { padding: 0.75rem 1.25rem !important; }
  div[style*="minHeight: '100vh'"] { flex-direction: column; padding-top: 5rem; }
}
`;  