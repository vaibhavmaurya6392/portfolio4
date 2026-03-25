import { useEffect, useState } from "react";
import "./Hero.css";

const sectionContent = {
  about: {
    eyebrow: "about me",
    titleTop: "Hi! I’m",
    titleBottom: "Vaibhav",
    description:
      "I build polished web experiences, backend systems, and security-minded projects that feel sharp, modern, and reliable.",
    detailsTitle: "About Me",
    details:
      "I focus on creating clean digital experiences with strong visual structure, responsive layouts, and practical engineering. I enjoy combining design, development, and problem solving into projects that feel refined and useful.",
    bullets: [
      "Modern UI focused development",
      "Strong interest in clean architecture",
      "Responsive and premium user experiences",
      "Project driven continuous learning",
    ],
    tools: ["React", "Next.js", "JavaScript", "HTML", "CSS", "Git"],
  },
  cybersecurity: {
    eyebrow: "security",
    titleTop: "Hi! I’m",
    titleBottom: "Vaibhav",
    description:
      "I explore security-minded systems, traffic analysis, and practical workflows that strengthen how applications and networks are understood and defended.",
    detailsTitle: "Cyber Security",
    details:
      "My interest in cybersecurity includes understanding web security basics, network traffic behavior, Linux based workflows, and learning how secure systems are analyzed, tested, and improved in practical environments.",
    bullets: [
      "Traffic inspection and analysis",
      "Security workflow understanding",
      "Web security fundamentals",
      "Hands-on lab based exploration",
    ],
    tools: ["Wireshark", "Kali Linux", "Nmap", "Burp Suite", "Linux"],
  },
  webdev: {
    eyebrow: "development",
    titleTop: "Hi! I’m",
    titleBottom: "Vaibhav",
    description:
      "I build sharp, responsive interfaces and full web experiences with modern structure, smooth interaction, and strong visual polish.",
    detailsTitle: "Web Development",
    details:
      "I enjoy building responsive websites and interactive user interfaces with strong attention to layout, motion, readability, and premium presentation. My focus is on making experiences that feel smooth and well designed across devices.",
    bullets: [
      "Responsive UI and layout design",
      "Interactive sections and transitions",
      "Component based development",
      "Premium landing page styling",
    ],
    tools: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Figma"],
  },
};

const tabs = [
  { key: "webdev", label: "Web Development", variant: "rect" },
  { key: "cybersecurity", label: "Cyber Security", variant: "circle" },
  { key: "about", label: "About", variant: "circle" },
];

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState("about");
  const [hovered, setHovered] = useState(null);
  const [transitioningTo, setTransitioningTo] = useState(null);
  const [phase, setPhase] = useState("idle");

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY || window.pageYOffset || 0);
    const onMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouse({ x, y });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  useEffect(() => {
    if (!transitioningTo) return;

    setPhase("expanding");
    const switchTimer = setTimeout(() => {
      setActive(transitioningTo);
      setPhase("reveal");
    }, 340);
    const endTimer = setTimeout(() => {
      setTransitioningTo(null);
      setPhase("idle");
    }, 980);

    return () => {
      clearTimeout(switchTimer);
      clearTimeout(endTimer);
    };
  }, [transitioningTo]);

  const current = sectionContent[active];

  const handleTabSelect = (key) => {
    if (transitioningTo || key === active) return;
    setHovered(null);
    setTransitioningTo(key);
  };

  return (
    <section className="hero" id="hero">
      <div className="hero-parallax-bg" aria-hidden="true">
        <div
          className="hero-layer hero-layer--slow"
          style={{ transform: `translate3d(0, ${scrollY * 0.07}px, 0)` }}
        >
          <span className="hero-glow hero-glow--left" />
          <span className="hero-glow hero-glow--right" />
          <span className="hero-glow hero-glow--bottom" />
        </div>

        <div
          className="hero-layer hero-layer--mid"
          style={{ transform: `translate3d(${mouse.x * 10}px, ${scrollY * 0.14 + mouse.y * 10}px, 0)` }}
        >
          <span className="hero-shape hero-shape--left-card" />
          <span className="hero-shape hero-shape--left-dot" />
          <span className="hero-shape hero-shape--right-dot" />
        </div>

        <div
          className="hero-layer hero-layer--fast"
          style={{ transform: `translate3d(${mouse.x * 18}px, ${scrollY * 0.22 + mouse.y * 16}px, 0)` }}
        >
          <span className="hero-shape hero-shape--top-card" />
          <span className="hero-shape hero-shape--mid-orb" />
          <span className="hero-shape hero-shape--bottom-card" />
        </div>

        <div
          className="hero-grid"
          style={{ transform: `translate3d(${mouse.x * 24}px, ${scrollY * 0.08 + mouse.y * 18}px, 0)` }}
        />
      </div>

      <div className="content hero-content-wrap">
        <div className="hero-main-grid">
          <div className="hero-left-panel">
            <div className="hero-eyebrow">{current.eyebrow}</div>

            <div className="hero-heading-block">
              <div className="hero-heading-top">{current.titleTop}</div>
              <div className="hero-heading-bottom">{current.titleBottom}</div>
            </div>

            <p className="hero-tagline">{current.description}</p>

            <div className="hero-info-card">
              <h2>{current.detailsTitle}</h2>
              <p>{current.details}</p>

              <div className="hero-info-grid">
                <div>
                  <h3>What I Know</h3>
                  <div className="hero-list-stack">
                    {current.bullets.map((item) => (
                      <div key={item} className="hero-chip-card">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3>Tools I’m Familiar With</h3>
                  <div className="hero-tool-cloud">
                    {current.tools.map((tool) => (
                      <span key={tool}>{tool}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="buttn">
              <a href="#contact">Contact Me</a>
              <a href="#about">Who I'm</a>
            </div>
          </div>

          <div className="hero-right-panel">
            <div className="hero-tab-stack">
              {tabs.map((tab, index) => {
                const isHovered = hovered === tab.key;
                const isActive = active === tab.key;
                const isTransitioning = transitioningTo === tab.key;
                const alignClass = ["is-right", "is-center", "is-left"][index];

                return (
                  <button
                    type="button"
                    key={tab.key}
                    onMouseEnter={() => !transitioningTo && setHovered(tab.key)}
                    onMouseLeave={() => setHovered(null)}
                    onClick={() => handleTabSelect(tab.key)}
                    className={[
                      "hero-tab",
                      `hero-tab--${tab.variant}`,
                      alignClass,
                      isActive ? "is-active" : "",
                      isHovered && !isActive ? "is-hovered" : "",
                      isTransitioning ? "is-transitioning" : "",
                      transitioningTo && !isTransitioning ? "is-dimmed" : "",
                    ].join(" ")}
                  >
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <TransitionOverlay phase={phase} target={transitioningTo || active} />
    </section>
  );
}

function TransitionOverlay({ phase, target }) {
  if (phase === "idle") return null;

  return (
    <div className="hero-transition-overlay">
      <div className="hero-transition-backdrop" />

      {target === "cybersecurity" && (
        <div className={`hero-transition-card ${phase === "reveal" ? "is-reveal" : ""}`}>
          <div className="hero-lock-shell">
            <div className="hero-lock-hook" />
            <div className="hero-lock-core" />
            <div className="hero-lock-line" />
          </div>
          <div className="hero-transition-text">Access Granted</div>
        </div>
      )}

      {target === "webdev" && (
        <div className={`hero-transition-console ${phase === "reveal" ? "is-reveal" : ""}`}>
          <div className="hero-console-dots">
            <span />
            <span />
            <span />
          </div>
          <div className="hero-console-screen">
            <div>&gt; booting dev-environment</div>
            <div>&gt; loading ui modules...</div>
            <div>&gt; compiling components...</div>
            <div>&gt; running frontend build...</div>
            <div>&gt; injecting styles and motion...</div>
            <div className="hero-console-ready">&gt; webdev.ready_</div>
          </div>
        </div>
      )}

      {target === "about" && (
        <div className={`hero-transition-card ${phase === "reveal" ? "is-reveal" : ""}`}>
          <div className="hero-transition-home-label">about</div>
          <div className="hero-transition-home-title">Restoring original view</div>
        </div>
      )}
    </div>
  );
}
