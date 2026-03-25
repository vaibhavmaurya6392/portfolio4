import "./ProfileDetails.css";
import { FaCloud, FaServer, FaCode, FaFire, FaBolt, FaTrophy, FaBookOpen } from "react-icons/fa";
import { SiHackerrank, SiLeetcode, SiKaggle } from "react-icons/si";

const educationItems = [
  {
    dotClass: "purple",
    school: "Lovely Professional University",
    program: "Bachelor of Technology - Computer Science and Engineering",
    location: "Phagwara, Punjab",
    score: "CGPA: 6.8",
    duration: "Since August 2023",
  },
  {
    dotClass: "blue",
    school: "R.P Sachan Inter College",
    program: "Intermediate",
    location: "Fatehpur, Uttar Pradesh",
    score: "85%",
    duration: "April 2020 - March 2022",
  },
  {
    dotClass: "pink",
    school: "S.C.D.M Inter College",
    program: "Matriculation",
    location: "Fatehpur, Uttar Pradesh",
    score: "63%",
    duration: "April 2019 - March 2020",
  },
];

const certifications = [
  {
    icon: FaCloud,
    title: "Cloud Computing Certification",
    org: "NPTEL",
    completed: "Completed: October 2023",
    iconClass: "purple",
  },
  {
    icon: FaServer,
    title: "Server-Side JavaScript with Node.js",
    org: "Coursera",
    completed: "Completed: May 2024",
    iconClass: "blue",
  },
  {
    icon: FaCode,
    title: "HTML, CSS and JavaScript for Web Developers",
    org: "Coursera - Johns Hopkins",
    completed: "Completed: 2023",
    iconClass: "green",
  },
];

const milestones = [
  {
    icon: <FaFire />,
    title: "50-Day LeetCode Streak",
    text: "Consistent daily problem solving",
  },
  {
    icon: <FaBolt />,
    title: "Solved 150+ LeetCode Problems",
    text: "Across easy, medium & hard difficulties",
  }
  
];

const competitiveCards = [
  {
    icon: <SiLeetcode />,
    title: "LeetCode",
    value: "150+",
    label: "Problems Solved",
    chip: "50-Day Streak 🔥",
  },
  {
    icon: <SiHackerrank />,
    title: "HackerRank",
    value: "★★★★",
    label: "Problem Solving",
    chip: "Gold Badge",
  },
  {
    icon: <SiKaggle />,
    title: "Kaggle",
    value: "3",
    label: "Competitions Joined",
    chip: "Contributor",
  },
  {
    icon: <FaTrophy />,
    title: "Hackathons",
    value: "5+",
    label: "Participated",
    chip: "2 Finalist Rounds",
  },
];

function SectionHead({ eyebrow, title, subtitle }) {
  return (
    <div className="pd-head">
      <span className="pd-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  );
}

function ProfileDetails() {
  return (
    <div className="profile-details">
      <section className="pd-section education-section" id="education">
        <SectionHead
          eyebrow="EDUCATION"
          title="Academic Journey"
          subtitle="Building strong foundations for a career in technology."
        />

        <div className="education-timeline">
          {educationItems.map((item) => (
            <article className="education-row" key={`${item.school}-${item.program}`}>
              <span className={`timeline-dot ${item.dotClass}`}></span>
              <div className="education-card">
                <h3>{item.school}</h3>
                <h4>{item.program}</h4>
                <p className="location">{item.location}</p>
                <div className="education-meta">
                  <span className={`score-pill ${item.dotClass}`}>{item.score}</span>
                  <span className="duration-text">{item.duration}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="pd-section" id="certifications">
        <SectionHead
          eyebrow="CERTIFICATIONS"
          title="Credentials"
          subtitle="Verified learning milestones from reputed institutions."
        />

        <div className="pd-grid three">
          {certifications.map((item) => {
            const Icon = item.icon;
            return (
              <article className="pd-card cert-card" key={item.title}>
                <div className={`cert-icon ${item.iconClass}`}>
                  <Icon />
                </div>
                <h3>{item.title}</h3>
                <p className="accent-line">{item.org}</p>
                <p className="muted">{item.completed}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="pd-section" id="milestones">
        <SectionHead
          eyebrow="ACHIEVEMENTS"
          title="Milestones"
          subtitle="Recognition and personal records that reflect consistency and dedication."
        />

        <div className="pd-grid three">
          {milestones.map((item) => (
            <article className="pd-card milestone-card" key={item.title}>
              <div className="milestone-icon">{item.icon}</div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="pd-section" id="competitive-programming">
        <SectionHead
          eyebrow="COMPETITIVE PROGRAMMING"
          title="On the Leaderboard"
          subtitle="Honing algorithmic thinking through competitive platforms."
        />

        <div className="pd-grid four">
          {competitiveCards.map((item) => (
            <article className="pd-card cp-card" key={item.title}>
              <div className="cp-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <div className="cp-value">{item.value}</div>
              <p>{item.label}</p>
              <span className="chip gold">{item.chip}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="pd-section" id="publications">
        <SectionHead
          eyebrow="RESEARCH & PUBLICATIONS"
          title="Academic Contributions"
          subtitle="Contributing to the body of knowledge in emerging tech domains."
        />

        <article className="pd-card publication-card">
          <div className="publication-watermark"><FaBookOpen /></div>
          <h3>AI-Based Energy Consumption Optimization Using IoT Sensors</h3>
          <p className="accent-line">Published in: International Journal of Smart Systems</p>
          <p>
            This research proposes a machine learning framework leveraging IoT sensor data to predict and optimize
            energy consumption patterns in commercial buildings. By applying deep learning models to real-time sensor
            streams, the system achieves up to 30% energy reduction while maintaining occupant comfort levels.
          </p>
          <div className="publication-actions">
            <span className="chip">Vaibhav Maurya</span>
            <span className="chip">Co-Author A</span>
            <span className="chip">Co-Author B</span>
            <a className="chip action" href="#contact">Read Publication</a>
          </div>
        </article>
      </section>
    </div>
  );
}

export default ProfileDetails;
