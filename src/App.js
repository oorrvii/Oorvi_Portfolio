import { useState, useEffect } from "react";

const STARS = Array.from({ length: 160 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2 + 0.5,
  opacity: Math.random() * 0.7 + 0.2,
  duration: Math.random() * 4 + 2,
}));

const NAV = ["About", "Projects", "Skills", "Contact"];

const ML_PROJECTS = [
  {
    title: "CreditSight",
    desc: "Alternative credit scoring model for the credit-invisible — gig workers, daily-wage earners, first-time earners — using behavioral signals like payment regularity, spending discipline, and income stability instead of formal credit history. Every score ships with a plain-language explanation, for both individual users and banks/NBFCs reviewing batches with an adjustable approval threshold.",
    tags: ["Alternative Credit Scoring", "Explainable ML", "Scikit-learn", "Streamlit"],
    live: "https://creditsightt.streamlit.app/",
    github: "https://github.com/oorrvii",
    accent: "#2dd4bf",
  },
  {
    title: "FinShield",
    desc: "ML-powered risk-screening platform for predatory instant-loan apps. Logistic Regression classifier trained on a self-scraped & labeled dataset of 80+ real lending apps (RBI flagged apps + RBI-registered NBFCs as ground truth), achieving 88% accuracy and 0.937 ROC-AUC — with full explainability behind every score. Built for Brainwave 2026 hackathon.",
    tags: ["Logistic Regression", "NLP / VADER", "Scikit-learn", "Streamlit"],
    live: "https://finshield---loan-app-detectorgit-bywwrgim8e5mbnpnzn3qme.streamlit.app/",
    github: "https://github.com/oorrvii",
    accent: "#f87171",
  },
  {
    title: "FraudShield",
    desc: "Real-time credit card fraud detector trained on 284,807 transactions. Handles extreme class imbalance (0.17%) with 93% precision and 0.86 F1 score.",
    tags: ["Random Forest", "Scikit-learn", "Streamlit"],
    live: "https://creditcardfrauddetection-q8frju3uzky7dgbemkewsd.streamlit.app/",
    github: "https://github.com/oorrvii",
    accent: "#818cf8",
  },
  {
    title: "Breast Cancer Classifier",
    desc: "Logistic regression model classifying tumors as benign or malignant with 96.70% accuracy using 9 cytology features from the Wisconsin dataset.",
    tags: ["Logistic Regression", "Scikit-learn", "Streamlit"],
    live: "https://breastcancerclassifier-z2j9ti8kzusqgtgxvqqd8f.streamlit.app/",
    github: "https://github.com/oorrvii",
    accent: "#c084fc",
  },
  {
    title: "Customer Segmentation using RFM Analysis & K-Means Clustering",
    desc: "Segmenting 4,338 customers from 500k+ retail transactions into actionable behavioral groups using RFM Analysis, K-Means Clustering, and Hierarchical Clustering — deployed as an interactive Streamlit dashboard.",
    tags: ["K-Means Clustering","Hierarchical Clustering","RFM", "Pandas", "Streamlit"],
    live: "https://customer-segmentation-izkvtqe7a8kkgg6qztetbj.streamlit.app/",
    github: "https://github.com/oorrvii",
    accent: "#34d399",
  },
];

const FRONTEND_PROJECTS = [
  {
    title: "Plateify",
    desc: "Recipe discovery platform where users search and explore meals by ingredient or cuisine. Integrated a third-party food API with a clean, mobile-friendly UI.",
    tags: ["React", "REST API", "Vercel"],
    live: "https://plateify.vercel.app/",
    github: "https://github.com/oorrvii",
    accent: "#fb923c",
  },
  {
    title: "FinSplit",
    desc: "Real-time bill-splitting tool supporting multiple participants, custom shares, and running balance tracking with dynamic state management.",
    tags: ["React", "JavaScript", "Vercel"],
    live: "https://fin-split-ten.vercel.app/",
    github: "https://github.com/oorrvii",
    accent: "#34d399",
  },
  {
    title: "DevPulse",
    desc: "Developer portfolio dashboard that fetches and displays GitHub activity, repositories, and contribution stats via the GitHub API.",
    tags: ["React", "GitHub API", "Vercel"],
    live: "https://dev-pulse-ten.vercel.app/",
    github: "https://github.com/oorrvii",
    accent: "#818cf8",
  },
  {
    title: "Moodify",
    desc: "Web app that recommends Spotify playlists based on the user's selected mood using the Spotify API.",
    tags: ["React", "Spotify API", "Vercel"],
    live: "https://moodify-egl2naj31-oorrviis-projects.vercel.app/",
    github: "https://github.com/oorrvii",
    accent: "#f472b6",
  },
];

const AI_PROJECTS = [
  {
    title: "AI Learning Tutor",
    desc: "LLM-powered tutor that adapts explanations to the learner's level and answers questions interactively.",
    tags: ["LLM APIs", "Python", "GenAI"],
    live: "#",
    github: "https://github.com/oorrvii/GenAI_Workshop",
    accent: "#fbbf24",
  },
  {
    title: "AI Travel Planner",
    desc: "Conversational travel planning assistant that generates personalized itineraries using large language models.",
    tags: ["LLM APIs", "Python", "GenAI"],
    live: "#",
    github: "https://github.com/oorrvii/GenAI_Workshop",
    accent: "#38bdf8",
  },
  {
    title: "Conversational Chat Assistant",
    desc: "Multi-turn chat assistant built with LLM APIs, maintaining context across conversations for natural dialogue.",
    tags: ["LLM APIs", "Python", "GenAI"],
    live: "#",
    github: "https://github.com/oorrvii/GenAI_Workshop",
    accent: "#a78bfa",
  },
];

const FREELANCE_PROJECTS = [
  {
    title: "Stickbe",
    desc: "E-commerce platform designed and built for a client, with product browsing, cart flow, and email-based order/contact handling.",
    tags: ["React", "EmailJS", "Vercel"],
    live: "https://stick-be-iota.vercel.app/",
    github: "https://github.com/oorrvii",
    accent: "#facc15",
  },
];

const SKILLS = [
  { name: "Python", icon: "🐍" },
  { name: "Machine Learning", icon: "🧠" },
  { name: "Scikit-learn", icon: "🤖" },
  { name: "Pandas", icon: "🐼" },
  { name: "NumPy", icon: "🔢" },
  { name: "Streamlit", icon: "⚡" },
  { name: "React.js", icon: "⚛️" },
  { name: "Node.js", icon: "🟢" },
  { name: "MongoDB", icon: "🍃" },
  { name: "Express.js", icon: "🚂" },
  { name: "Prompt Engineering", icon: "💬" },
  { name: "LLM APIs", icon: "🌐" },
  { name: "C", icon: "⚙️" },
  { name: "Git & GitHub", icon: "🐙" },
  { name: "REST APIs", icon: "🔌" },
  { name: "SQL", icon: "🗄️" },
];

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}

function StarField() {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}>
      {STARS.map((s) => (
        <div key={s.id} style={{
          position: "absolute", left: `${s.x}%`, top: `${s.y}%`,
          width: s.size, height: s.size, borderRadius: "50%",
          background: "#fff", opacity: s.opacity,
          animation: `twinkle ${s.duration}s ease-in-out infinite alternate`,
        }} />
      ))}
    </div>
  );
}

function Orb({ style }) {
  return <div style={{ position: "absolute", borderRadius: "50%", filter: "blur(80px)", pointerEvents: "none", ...style }} />;
}

function ProjectCard({ p, i, hovered, onHover, onLeave }) {
  return (
    <div
      onMouseEnter={() => onHover(i)}
      onMouseLeave={onLeave}
      style={{
        background: hovered ? `rgba(${hexToRgb(p.accent)},0.07)` : "rgba(255,255,255,0.02)",
        border: `1px solid ${hovered ? `${p.accent}55` : "rgba(255,255,255,0.06)"}`,
        borderRadius: 14, padding: "1.4rem",
        transition: "all 0.2s ease",
        transform: hovered ? "translateY(-3px)" : "none",
        display: "flex", flexDirection: "column", gap: "0.6rem",
      }}
    >
      <div>
        {p.tags.map((t) => (
          <span key={t} style={{
            display: "inline-block",
            background: `rgba(${hexToRgb(p.accent)},0.12)`,
            color: p.accent, fontSize: "0.58rem", fontWeight: 700,
            letterSpacing: "0.1em", textTransform: "uppercase",
            padding: "0.18rem 0.55rem", borderRadius: 4,
            marginRight: "0.35rem", marginBottom: "0.35rem",
          }}>{t}</span>
        ))}
      </div>
      <div style={{ fontSize: "1rem", fontWeight: 800, color: "#fff", letterSpacing: "-0.02em" }}>{p.title}</div>
      <p style={{ fontSize: "0.78rem", color: "#64748b", lineHeight: 1.65, flex: 1 }}>{p.desc}</p>
      <div style={{ display: "flex", gap: "0.7rem" }}>
        {p.live !== "#" && (
          <a href={p.live} target="_blank" rel="noreferrer" style={{ fontSize: "0.7rem", fontWeight: 700, color: p.accent, textDecoration: "none", letterSpacing: "0.04em" }}>↗ Live Demo</a>
        )}
        <a href={p.github} target="_blank" rel="noreferrer" style={{ fontSize: "0.7rem", fontWeight: 700, color: "#475569", textDecoration: "none", letterSpacing: "0.04em" }}>↗ GitHub</a>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [hoveredML, setHoveredML] = useState(null);
  const [hoveredFE, setHoveredFE] = useState(null);
  const [hoveredAI, setHoveredAI] = useState(null);
  const [hoveredFreelance, setHoveredFreelance] = useState(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [tab, setTab] = useState("ml");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const tabProjects = tab === "ml" ? ML_PROJECTS : tab === "frontend" ? FRONTEND_PROJECTS : tab === "ai" ? AI_PROJECTS : FREELANCE_PROJECTS;
  const tabHovered = tab === "ml" ? hoveredML : tab === "frontend" ? hoveredFE : tab === "ai" ? hoveredAI : hoveredFreelance;
  const tabSetHovered = tab === "ml" ? setHoveredML : tab === "frontend" ? setHoveredFE : tab === "ai" ? setHoveredAI : setHoveredFreelance;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { background: #060818; }
        @keyframes twinkle { from { opacity: 0.1; } to { opacity: 0.9; } }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-18px); } }
        @keyframes orbit { from { transform: rotate(0deg) translateX(80px) rotate(0deg); } to { transform: rotate(360deg) translateX(80px) rotate(-360deg); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        .fade-up { animation: fadeUp 0.9s ease forwards; }
        .planet { animation: float 6s ease-in-out infinite; }
        .orbit-dot { animation: orbit 8s linear infinite; }
        a { text-decoration: none; }
      `}</style>

      <div style={{ minHeight: "100vh", background: "#060818", color: "#e2e8f0", fontFamily: "'Plus Jakarta Sans', sans-serif", position: "relative", overflowX: "hidden" }}>
        <StarField />
        <Orb style={{ width: 500, height: 500, background: "rgba(99,102,241,0.13)", top: -120, right: -120 }} />
        <Orb style={{ width: 400, height: 400, background: "rgba(139,92,246,0.09)", top: "40%", left: -150 }} />
        <Orb style={{ width: 350, height: 350, background: "rgba(99,102,241,0.07)", bottom: "10%", right: -100 }} />

        {/* Nav */}
        <nav style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          display: "flex", justifyContent: "space-between", alignItems: "center",
          padding: "1rem 2.5rem",
          background: scrolled ? "rgba(6,8,24,0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(129,140,248,0.1)" : "none",
          transition: "all 0.3s ease",
        }}>
          <div style={{ fontSize: "1.1rem", fontWeight: 800, letterSpacing: "-0.03em", color: "#fff" }}>
            Oorvi<span style={{ color: "#818cf8" }}>.</span>
          </div>
          <div style={{ display: "flex", gap: "2rem" }}>
            {NAV.map((n) => (
              <span key={n} onClick={() => { scrollTo(n.toLowerCase()); setActive(n); }}
                style={{ fontSize: "0.8rem", fontWeight: 600, color: active === n ? "#a5b4fc" : "#64748b", cursor: "pointer", letterSpacing: "0.04em", transition: "color 0.2s" }}
                onMouseEnter={(e) => e.target.style.color = "#a5b4fc"}
                onMouseLeave={(e) => e.target.style.color = active === n ? "#a5b4fc" : "#64748b"}
              >{n}</span>
            ))}
          </div>
        </nav>

        {/* Hero */}
        <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "6rem 2rem 4rem", position: "relative", zIndex: 1 }}>
          <div className="planet" style={{ position: "absolute", top: "18%", right: "8%", opacity: 0.5, zIndex: 0 }}>
            <div style={{ width: 110, height: 110, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #6366f1, #1e1b4b)", boxShadow: "0 0 60px rgba(99,102,241,0.4)" }} />
            <div className="orbit-dot" style={{ position: "absolute", top: "50%", left: "50%", width: 7, height: 7, borderRadius: "50%", background: "#a5b4fc", marginTop: -3.5, marginLeft: -3.5 }} />
          </div>
          <div style={{ position: "absolute", top: "15%", right: "7%", width: 125, height: 125, borderRadius: "50%", border: "1px dashed rgba(129,140,248,0.2)" }} />

          <div className="fade-up" style={{ position: "relative", zIndex: 1, maxWidth: 680 }}>
            <div style={{ display: "inline-block", background: "rgba(129,140,248,0.1)", border: "1px solid rgba(129,140,248,0.3)", color: "#a5b4fc", fontSize: "0.63rem", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", padding: "0.28rem 1rem", borderRadius: 20, marginBottom: "1.5rem" }}>
              ✦ Open to Internships · Summer 2027
            </div>
            <h1 style={{ fontSize: "clamp(2.8rem, 8vw, 5rem)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.05, marginBottom: "0.6rem", background: "linear-gradient(135deg, #ffffff 0%, #a5b4fc 50%, #818cf8 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Oorvi Kulshreshtha
            </h1>
            <p style={{ fontSize: "clamp(0.95rem, 2vw, 1.15rem)", color: "#475569", marginBottom: "2rem", lineHeight: 1.6 }}>
              Turning data into decisions,{" "}
              <span style={{ color: "#a5b4fc", fontWeight: 600 }}>models into products.</span>
            </p>
            <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "2.5rem" }}>
              <button onClick={() => scrollTo("projects")}
                style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)", color: "#fff", border: "none", borderRadius: 8, padding: "0.65rem 1.4rem", fontSize: "0.82rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.03em" }}
                onMouseEnter={(e) => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 24px rgba(99,102,241,0.4)"; }}
                onMouseLeave={(e) => { e.target.style.transform = "none"; e.target.style.boxShadow = "none"; }}
              >View Projects →</button>
              <button onClick={() => scrollTo("contact")}
                style={{ background: "transparent", color: "#a5b4fc", border: "1px solid rgba(129,140,248,0.4)", borderRadius: 8, padding: "0.65rem 1.4rem", fontSize: "0.82rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}
                onMouseEnter={(e) => { e.target.style.borderColor = "rgba(129,140,248,0.7)"; }}
                onMouseLeave={(e) => { e.target.style.borderColor = "rgba(129,140,248,0.4)"; }}
              >Get in Touch</button>
            </div>
            <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center" }}>
              {[{ label: "GitHub", href: "https://github.com/oorrvii" }, { label: "LinkedIn", href: "https://www.linkedin.com/in/oorvi-kulshreshtha-a807a1313" }, { label: "Email", href: "mailto:oorvikulshreshtha15@gmail.com" }].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                  style={{ fontSize: "0.75rem", fontWeight: 600, color: "#374151", letterSpacing: "0.08em", textTransform: "uppercase", transition: "color 0.2s" }}
                  onMouseEnter={(e) => e.target.style.color = "#a5b4fc"}
                  onMouseLeave={(e) => e.target.style.color = "#374151"}
                >{s.label}</a>
              ))}
            </div>
          </div>
        </section>

        <hr style={{ border: "none", borderTop: "1px solid rgba(129,140,248,0.08)", margin: "0 2rem" }} />

        {/* About */}
        <section id="about" style={{ position: "relative", zIndex: 1, maxWidth: 860, margin: "0 auto", padding: "5rem 2rem" }}>
          <div style={{ fontSize: "0.63rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#818cf8", marginBottom: "0.5rem" }}>✦ About me</div>
          <h2 style={{ fontSize: "clamp(1.7rem, 4vw, 2.3rem)", fontWeight: 800, letterSpacing: "-0.03em", color: "#fff", marginBottom: "1.2rem" }}>The person behind the models.</h2>
          <div style={{ background: "rgba(129,140,248,0.04)", border: "1px solid rgba(129,140,248,0.1)", borderRadius: 16, padding: "2rem" }}>
            <p style={{ fontSize: "0.92rem", color: "#64748b", lineHeight: 1.85, marginBottom: "1rem" }}>
              I'm a 3rd year B.Tech Computer Science student at Hindustan College of Science & Technology. I build ML models, React apps, and AI-powered tools — and deploy all of them. Still early in my journey, but already shipping real products.
            </p>
            <p style={{ fontSize: "0.92rem", color: "#64748b", lineHeight: 1.85 }}>
              Currently deep in Machine Learning — classification, regression, and everything in between. Next stop: deep learning, AI engineering, and agentic systems. I don't just want to learn algorithms. I want to build things people can actually use.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.8rem", marginTop: "1.5rem" }}>
              {[{ n: "8.0", l: "CGPA" }, { n: "9+", l: "Projects" }, { n: "3+", l: "Domains" }, { n: "2028", l: "Graduating" }].map((s) => (
                <div key={s.l} style={{ background: "rgba(129,140,248,0.06)", border: "1px solid rgba(129,140,248,0.1)", borderRadius: 10, padding: "1rem", textAlign: "center" }}>
                  <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "#a5b4fc", letterSpacing: "-0.03em" }}>{s.n}</div>
                  <div style={{ fontSize: "0.62rem", fontWeight: 600, color: "#374151", letterSpacing: "0.08em", textTransform: "uppercase", marginTop: 2 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <hr style={{ border: "none", borderTop: "1px solid rgba(129,140,248,0.08)", margin: "0 2rem" }} />

        {/* Projects */}
        <section id="projects" style={{ position: "relative", zIndex: 1, maxWidth: 860, margin: "0 auto", padding: "5rem 2rem" }}>
          <div style={{ fontSize: "0.63rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#818cf8", marginBottom: "0.5rem" }}>✦ Projects</div>
          <h2 style={{ fontSize: "clamp(1.7rem, 4vw, 2.3rem)", fontWeight: 800, letterSpacing: "-0.03em", color: "#fff", marginBottom: "1.5rem" }}>Things I've built & shipped.</h2>

          {/* Tabs */}
          <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem" }}>
            {[{ key: "ml", label: "ML / Data Science" }, { key: "frontend", label: "Frontend" }, { key: "ai", label: "AI / GenAI" }, { key: "freelance", label: "Freelance" }].map((t) => (
              <button key={t.key} onClick={() => setTab(t.key)}
                style={{
                  background: tab === t.key ? "rgba(129,140,248,0.15)" : "transparent",
                  border: `1px solid ${tab === t.key ? "rgba(129,140,248,0.5)" : "rgba(255,255,255,0.06)"}`,
                  color: tab === t.key ? "#a5b4fc" : "#475569",
                  borderRadius: 8, padding: "0.45rem 1rem",
                  fontSize: "0.75rem", fontWeight: 700, cursor: "pointer",
                  fontFamily: "inherit", letterSpacing: "0.04em",
                  transition: "all 0.15s",
                }}
              >{t.label}</button>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "0.85rem" }}>
            {tabProjects.map((p, i) => (
              <ProjectCard key={i} p={p} i={i} hovered={tabHovered === i} onHover={tabSetHovered} onLeave={() => tabSetHovered(null)} />
            ))}
          </div>
        </section>

        <hr style={{ border: "none", borderTop: "1px solid rgba(129,140,248,0.08)", margin: "0 2rem" }} />

        {/* Skills */}
        <section id="skills" style={{ position: "relative", zIndex: 1, maxWidth: 860, margin: "0 auto", padding: "5rem 2rem" }}>
          <div style={{ fontSize: "0.63rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#818cf8", marginBottom: "0.5rem" }}>✦ Skills</div>
          <h2 style={{ fontSize: "clamp(1.7rem, 4vw, 2.3rem)", fontWeight: 800, letterSpacing: "-0.03em", color: "#fff", marginBottom: "1.5rem" }}>Tools of the trade.</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.7rem" }}>
            {SKILLS.map((s, i) => (
              <div key={i}
                onMouseEnter={() => setHoveredSkill(i)}
                onMouseLeave={() => setHoveredSkill(null)}
                style={{
                  background: hoveredSkill === i ? "rgba(129,140,248,0.1)" : "rgba(255,255,255,0.02)",
                  border: `1px solid ${hoveredSkill === i ? "rgba(129,140,248,0.4)" : "rgba(255,255,255,0.05)"}`,
                  borderRadius: 10, padding: "0.9rem 0.75rem", textAlign: "center",
                  transition: "all 0.15s",
                  transform: hoveredSkill === i ? "translateY(-2px)" : "none",
                }}
              >
                <div style={{ fontSize: "1.3rem", marginBottom: "0.4rem" }}>{s.icon}</div>
                <div style={{ fontSize: "0.7rem", fontWeight: 600, color: hoveredSkill === i ? "#a5b4fc" : "#475569", letterSpacing: "0.02em" }}>{s.name}</div>
              </div>
            ))}
          </div>
        </section>

        <hr style={{ border: "none", borderTop: "1px solid rgba(129,140,248,0.08)", margin: "0 2rem" }} />

        {/* Contact */}
        <section id="contact" style={{ position: "relative", zIndex: 1, maxWidth: 860, margin: "0 auto", padding: "5rem 2rem" }}>
          <div style={{ fontSize: "0.63rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#818cf8", marginBottom: "0.5rem" }}>✦ Contact</div>
          <h2 style={{ fontSize: "clamp(1.7rem, 4vw, 2.3rem)", fontWeight: 800, letterSpacing: "-0.03em", color: "#fff", marginBottom: "1.2rem" }}>Let's connect.</h2>
          <div style={{ background: "rgba(129,140,248,0.04)", border: "1px solid rgba(129,140,248,0.1)", borderRadius: 16, padding: "2.5rem", textAlign: "center" }}>
            <div style={{ fontSize: "clamp(1.3rem, 3vw, 1.8rem)", fontWeight: 800, color: "#fff", letterSpacing: "-0.03em", marginBottom: "0.5rem" }}>Open to opportunities ✦</div>
            <p style={{ fontSize: "0.88rem", color: "#475569", marginBottom: "2rem", lineHeight: 1.7 }}>
              Looking for ML / AI internships for Summer 2027.<br />Always happy to connect, collaborate, or just talk tech.
            </p>
            <div style={{ display: "flex", gap: "0.8rem", justifyContent: "center", flexWrap: "wrap" }}>
              {[
                { label: "✉ Email", href: "mailto:oorvikulshreshtha15@gmail.com" },
                { label: "⌥ LinkedIn", href: "https://www.linkedin.com/in/oorvi-kulshreshtha-a807a1313" },
                { label: "◈ GitHub", href: "https://github.com/oorrvii" },
              ].map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", background: "rgba(129,140,248,0.08)", border: "1px solid rgba(129,140,248,0.2)", color: "#a5b4fc", fontSize: "0.78rem", fontWeight: 700, padding: "0.55rem 1.2rem", borderRadius: 8, letterSpacing: "0.04em", transition: "all 0.15s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(129,140,248,0.15)"; e.currentTarget.style.borderColor = "rgba(129,140,248,0.4)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(129,140,248,0.08)"; e.currentTarget.style.borderColor = "rgba(129,140,248,0.2)"; }}
                >{l.label}</a>
              ))}
            </div>
          </div>
        </section>

        <div style={{ textAlign: "center", padding: "2rem", fontSize: "0.65rem", color: "#1a2035", position: "relative", zIndex: 1, letterSpacing: "0.08em" }}>
          OORVI KULSHRESHTHA · BUILT WITH REACT · {new Date().getFullYear()}
        </div>
      </div>
    </>
  );
}