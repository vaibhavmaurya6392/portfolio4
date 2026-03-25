import "./Project.css";

import img1 from "../../assets/images/Cleveroad.jpg";
import img2 from "../../assets/images/project2.png";
import img3 from "../../assets/images/Weather Forecast Dashboard.jpg";
import img4 from "../../assets/images/WordPress dashboard design concept.jpg";
import img5 from "../../assets/images/Game Dashboard Design.jpg";
import img6 from "../../assets/images/Task manager app.jpg";

const projects = [
  {
    title: "SafeDomain Guard",
    img: img3,
    desc: "Blocks unsafe and malicious domains in real-time to protect users.",
    skills: ["Security", "JS", "Web"]
  },

  {
    title: "PhishShield AI",
    img: img4,
    desc: "AI-based phishing and email spam detection system.",
    skills: ["ML", "Security", "Python"]
  },

  {
    title: "E-Commerce Website",
    img: img1,
    desc: "Modern online store with product filtering, cart, and payment system.",
    skills: ["HTML", "CSS", "JavaScript"]
  },

  {
    title: "Portfolio Website",
    img: img2,
    desc: "Personal portfolio to showcase my design and coding projects.",
    skills: ["HTML", "CSS", "Bootstrap"]
  },

  {
    title: "Weather App",
    img: img3,
    desc: "Responsive app showing real-time weather data using API integration.",
    skills: ["HTML", "CSS", "API"]
  },

  {
    title: "Blog Website",
    img: img4,
    desc: "Clean and simple blogging platform with markdown support.",
    skills: ["HTML", "Tailwind", "JavaScript"]
  },

  {
    title: "Game Landing Page",
    img: img5,
    desc: "Landing page for a game with animations and parallax effects.",
    skills: ["HTML", "CSS", "GSAP"]
  },

  {
    title: "Task Manager",
    img: img6,
    desc: "Task tracking web app with CRUD features and clean UI.",
    skills: ["HTML", "CSS", "JS"]
  }
];

const github_map = {'E-Commerce Website': 'https://github.com/vaibhavmaurya6392/modern-ecommerce-ai', 'Portfolio Website': 'https://github.com/vaibhavmaurya6392/portfolio3', 'Weather App': 'https://github.com/vaibhavmaurya6392/weathereport2', 'Blog Website': 'https://github.com/vaibhavmaurya6392/blogwebsite', 'Game Landing Page': 'https://github.com/vaibhavmaurya6392/game-landingpage2', 'Task Manager': 'https://github.com/vaibhavmaurya6392/taskmanager2', 'SafeDomain Guard': 'https://github.com/vaibhavmaurya6392/domainblocker', 'PhishShield AI': 'https://github.com/vaibhavmaurya6392/phishing-and-email-spam-detection-model'};

export default function Project() {

  return (

    <section className="project reveal" id="project">

      <div className="title">
        <h2>Project</h2>
      </div>

      <div className="projects-container">

        {projects.map((project, index) => (

          <div className="project-card" key={index}>

            <img src={project.img} alt={project.title} />

            <h3>{project.title}</h3>

            <p>{project.desc}</p>

            <div className="skills">
              {project.skills.map((skill, i) => (
                <a href="#" key={i}>{skill}</a>
              ))}
            </div>

            <div className="btns">

              <a href={github_map[project.title] || "#"} className="btn">
                <i className="fab fa-github"></i> GitHub
              </a>

              <a href="#" className="btn">
                <i className="fas fa-external-link-alt"></i> Blog
              </a>

            </div>

          </div>

        ))}

      </div>

    </section>

  );

}