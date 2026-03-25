import { useMemo, useState } from "react";
import "./Achievements.css";
import { FaArrowLeft, FaArrowRight, FaShieldAlt, FaCode, FaLaptopCode, FaBug, FaTrophy, FaLock, FaRocket, FaMedal } from "react-icons/fa";

const achievementData = [
  {
    icon: FaShieldAlt,
    label: "Cyber Security",
    title: "Security-First Mindset",
    desc: "Focused on building web experiences with practical security awareness and cleaner architecture.",
  },
  {
    icon: FaCode,
    label: "Frontend",
    title: "Responsive UI Projects",
    desc: "Designed modern interfaces that stay visually polished across desktop, tablet, and mobile layouts.",
  },
  {
    icon: FaLaptopCode,
    label: "Development",
    title: "Interactive Web Builds",
    desc: "Created portfolio, dashboard, landing page, and utility projects with strong attention to user flow.",
  },
  {
    icon: FaBug,
    label: "Problem Solving",
    title: "Debugging & Refinement",
    desc: "Comfortable identifying UI issues, improving structure, and polishing projects into presentable builds.",
  },
  {
    icon: FaTrophy,
    label: "Growth",
    title: "Consistent Learning",
    desc: "Actively expanding skills in web development, modern tooling, and practical cybersecurity concepts.",
  },
  {
    icon: FaLock,
    label: "Awareness",
    title: "Tool Familiarity",
    desc: "Hands-on exposure to cybersecurity workflows and tools that support safer digital product thinking.",
  },
  {
    icon: FaRocket,
    label: "Execution",
    title: "Project Delivery Focus",
    desc: "Driven to turn ideas into real, polished interfaces that can be shared, deployed, and showcased.",
  },
  {
    icon: FaMedal,
    label: "Approach",
    title: "Detail-Oriented Design",
    desc: "Strong interest in matching structure, motion, spacing, and tone so every section feels cohesive.",
  },
];

function Achievements() {
  const [index, setIndex] = useState(0);
  const visibleCards = 3;
  const maxIndex = Math.max(achievementData.length - visibleCards, 0);

  const trackStyle = useMemo(
    () => ({ transform: `translateX(-${index * (100 / visibleCards)}%)` }),
    [index]
  );

  const nextSlide = () => setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  const prevSlide = () => setIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));

  return (
    <section className="achievements" id="achievements">
      <div className="title">
        <h2>Achievements</h2>
      </div>

      <div className="achievements-head">
        <p>
          A quick look at the strengths, milestones, and work style that define my approach to building modern digital experiences.
        </p>

        <div className="achievement-controls">
          <button type="button" onClick={prevSlide} aria-label="Previous achievements">
            <FaArrowLeft />
          </button>
          <button type="button" onClick={nextSlide} aria-label="Next achievements">
            <FaArrowRight />
          </button>
        </div>
      </div>

      <div className="achievement-slider-window">
        <div className="achievement-track" style={trackStyle}>
          {achievementData.map((item, i) => {
            const Icon = item.icon;
            return (
              <article className="achievement-card" key={`${item.title}-${i}`}>
                <span className="achievement-badge">{item.label}</span>
                <div className="achievement-icon-wrap">
                  <Icon className="achievement-icon" />
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Achievements;
