import { useEffect, useState } from "react";
import "./About.css";
import Skills from "./Skills";

function About() {
  const baseUrl = import.meta.env.BASE_URL;
  const aboutPhotoUrl = `${baseUrl}about-photo.jpeg`;
  const altPhotoUrl = `${baseUrl}img4.png`;
  const cvUrl = `${baseUrl}vaibhav-maurya-cv.pdf`;
  const [flip, setFlip] = useState(false);
  const [showCv, setShowCv] = useState(false);

  useEffect(() => {
    if (!showCv) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setShowCv(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showCv]);

  return (
    <div className="about" id="about">
      <div className="title">
        <h2>About Me</h2>
      </div>

      <div className="content">
        <div className="photo-card" onClick={() => setFlip(!flip)}>
          <div className={flip ? "photo-inner flip" : "photo-inner"}>
            <div className="photo-front">
              <img src={aboutPhotoUrl} alt="Vaibhav Maurya portrait" />
            </div>

            <div className="photo-back">
              <img src={altPhotoUrl} alt="Vaibhav Maurya alternate portrait" />
            </div>
          </div>
        </div>

        <div className="text-about">
          <p>
            I am Vaibhav Maurya, a B.Tech Computer Science and Engineering student focused on backend development,
            API engineering, and practical cybersecurity. I enjoy building reliable Java and Spring Boot applications,
            working with REST APIs, SQL, and modern developer tools, while strengthening my foundations in computer
            networks, operating systems, and secure software development.
          </p>

          <div className="about-actions">
            <button type="button" onClick={() => setShowCv(true)}>View CV</button>
            <a href={cvUrl} download="Vaibhav-Maurya-CV.pdf">Download CV</a>
          </div>
        </div>
      </div>

      <Skills />

      {showCv && (
        <div className="cv-overlay" onClick={() => setShowCv(false)}>
          <div className="cv-modal" onClick={(event) => event.stopPropagation()}>
            <div className="cv-modal-header">
              <h3>Vaibhav Maurya - CV</h3>
              <div className="cv-modal-actions">
                <a href={cvUrl} download="Vaibhav-Maurya-CV.pdf">Download CV</a>
                <button type="button" onClick={() => setShowCv(false)}>Close</button>
              </div>
            </div>

            <div className="cv-sheet">
              <header className="cv-top">
                <h1>Vaibhav Maurya</h1>
                <div className="cv-contact-grid">
                  <p><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/vaibhav-maurya-63676839a/" target="_blank" rel="noreferrer">vaibhav-maurya-63676839a</a></p>
                  <p><strong>Email:</strong> <a href="mailto:mauryanaman097@gmail.com">mauryanaman097@gmail.com</a></p>
                  <p><strong>GitHub:</strong> <a href="https://github.com/vaibhavmaurya6392" target="_blank" rel="noreferrer">vaibhavmaurya6392</a></p>
                  <p><strong>Mobile:</strong> <a href="tel:+919336917905">+91-9336917905</a></p>
                </div>
              </header>

              <section className="cv-section">
                <h2>Skills</h2>
                <ul>
                  <li><strong>Language:</strong> Java (Core Java, OOP, Collections), SQL, RESTful APIs, JDBC.</li>
                  <li><strong>Frameworks:</strong> Spring Boot, Spring, Spring MVC, Spring Security, Hibernate / JPA (basics).</li>
                  <li><strong>Tools/Platforms:</strong> GitHub, Postman, IntelliJ IDEA, Linux (basic), Kali Linux, Nmap, Wireshark, Shodan.</li>
                  <li><strong>CS Fundamentals:</strong> DBMS, Operating Systems (OS), Computer Networks (TCP/IP, LAN), OOP, SQL.</li>
                  <li><strong>Soft Skills:</strong> Problem-Solving, Teamwork, Adaptability, Communication, Learning Agility.</li>
                  <li><strong>API Engineering:</strong> REST API Development, FastAPI, Flask, Postman, OpenAPI Spec, ChatGPT APIs.</li>
                </ul>
              </section>

              <section className="cv-section">
                <h2>Projects</h2>

                <article className="cv-entry">
                  <div className="cv-entry-head">
                    <h3>Attendance-Management</h3>
                    <span>Jan 2025</span>
                  </div>
                  <p className="cv-link-line"><a href="https://github.com/vaibhavmaurya6392" target="_blank" rel="noreferrer">GitHub</a></p>
                  <ul>
                    <li>Built a Java-based Attendance Management System that automates tracking of student attendance, replacing traditional manual registers with a digitized solution.</li>
                    <li>The system efficiently records, updates, and stores attendance data to reduce errors and save time for teachers or administrators.</li>
                    <li>It supports reliable attendance tracking for academic use and helps institutions retrieve and manage attendance history without manual paperwork.</li>
                    <li><strong>Built using:</strong> Java Spring Boot, JavaScript, RestAPI, H2 Console.</li>
                  </ul>
                </article>

                <article className="cv-entry">
                  <div className="cv-entry-head">
                    <h3>Modern-Ecommerce-Ai</h3>
                    <span>Nov 2024</span>
                  </div>
                  <p className="cv-link-line"><a href="https://github.com/vaibhavmaurya6392" target="_blank" rel="noreferrer">GitHub</a></p>
                  <ul>
                    <li>Built a modern e-commerce platform enhanced with AI features, enabling smarter recommendations and improved user experience.</li>
                    <li>Implemented AI-driven product suggestions and search enhancements to help users find relevant items faster.</li>
                    <li>Designed with a focus on scalability and real-world usability to demonstrate practical full-stack development skills.</li>
                    <li><strong>Built using:</strong> Java Spring Boot, JavaScript, RestAPI, H2 Console, integrated Anthropic API.</li>
                  </ul>
                </article>
              </section>

              <section className="cv-section two-col">
                <div>
                  <h2>Training</h2>
                  <article className="cv-entry compact">
                    <div className="cv-entry-head">
                      <h3>Unrevealing Basic Python</h3>
                      <span>CsePathshala</span>
                    </div>
                    <p>Successfully completed an online 25-hour live course titled “Unrevealing Basic Python towards ML/AI” held from 22 Feb 2024 to 23 Mar 2024.</p>
                  </article>
                  <article className="cv-entry compact">
                    <div className="cv-entry-head">
                      <h3>C Programming Language</h3>
                      <span>CsePathshala</span>
                    </div>
                    <p>Successfully completed an online 35+ hour live summer training on “C Programming Language” held from 10 Jun 2025 to 28 Jul 2025.</p>
                  </article>
                </div>

                <div>
                  <h2>Achievements</h2>
                  <article className="cv-entry compact">
                    <div className="cv-entry-head">
                      <h3>Winner (1st Place) - META-HACK 2024</h3>
                      <span>Nov 2024</span>
                    </div>
                    <p>Received a $500 merit reward.</p>
                  </article>
                </div>
              </section>

              <section className="cv-section">
                <h2>Certificates</h2>
                <ul className="cv-cert-list">
                  <li><span>Foundations of Cybersecurity (Google)</span><strong>Present</strong></li>
                  <li><span>Human Computer Interaction (NPTEL)</span><strong>Jan 2026</strong></li>
                  <li><span>TCP/IP and Advanced Topics - Coursera</span><strong>Nov 2024</strong></li>
                  <li><span>Fundamentals of Network Communication - Coursera</span><strong>Oct 2024</strong></li>
                  <li><span>The Bits and Bytes of Computer Networking - Coursera</span><strong>Sep 2024</strong></li>
                  <li><span>Peer-to-Peer Protocols and Local Area Networks - Coursera</span><strong>Sep 2024</strong></li>
                </ul>
              </section>

              <section className="cv-section">
                <h2>Education</h2>
                <div className="cv-education-list">
                  <article className="cv-entry compact">
                    <div className="cv-entry-head">
                      <h3>Lovely Professional University</h3>
                      <span>Phagwara, Punjab</span>
                    </div>
                    <p>Bachelor of Technology - Computer Science and Engineering; <strong>CGPA: 6.8</strong></p>
                    <p>Since August 2023</p>
                  </article>

                  <article className="cv-entry compact">
                    <div className="cv-entry-head">
                      <h3>R.P Sachan Inter College</h3>
                      <span>Fatehpur, Uttar Pradesh</span>
                    </div>
                    <p>Intermediate; <strong>Percentage: 85%</strong></p>
                    <p>April 2020 - March 2022</p>
                  </article>

                  <article className="cv-entry compact">
                    <div className="cv-entry-head">
                      <h3>S.C.D.M Inter College</h3>
                      <span>Fatehpur, Uttar Pradesh</span>
                    </div>
                    <p>Matriculation; <strong>Percentage: 63%</strong></p>
                    <p>April 2019 - March 2020</p>
                  </article>
                </div>
              </section>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default About;
