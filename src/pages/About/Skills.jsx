import "./Skills.css";
import { FaCode, FaLayerGroup, FaTools, FaBullseye, FaUsers } from "react-icons/fa";

const skillGroups = [
  {
    icon: <FaCode />,
    title: "Language",
    items: ["Java", "Core Java", "OOP", "Collections", "SQL", "RESTful APIs", "JDBC"],
  },
  {
    icon: <FaLayerGroup />,
    title: "Frameworks",
    items: ["Spring Boot", "Spring", "Spring MVC", "Spring Security", "Hibernate", "JPA"],
  },
  {
    icon: <FaTools />,
    title: "Tools / Platforms",
    items: ["GitHub", "Postman", "IntelliJ IDEA", "Linux", "Kali Linux", "Nmap", "Wireshark", "Shodan"],
  },
  {
    icon: <FaBullseye />,
    title: "CS Fundamentals",
    items: ["DBMS", "Operating Systems", "Computer Networks", "TCP/IP", "LAN"],
  },
  {
    icon: <FaUsers />,
    title: "Soft Skills",
    items: ["Problem-Solving", "Teamwork", "Adaptability", "Communication", "Learning Agility"],
  },
];

function Skills() {
  return (
    <section className="skills" aria-label="Skills">
      <div className="skills-panel">
        <div className="skills-track">
          {[...skillGroups, ...skillGroups].map((group, index) => (
            <article className="skill-card" key={`${group.title}-${index}`}>
              <div className="skill-card-head">
                <span className="skill-icon">{group.icon}</span>
                <h3>{group.title}</h3>
              </div>

              <div className="skill-tags">
                {group.items.map((item) => (
                  <span className="skill-tag" key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
