import "./Header.css";
import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faInstagram, faLinkedin } from "@fortawesome/free-brands-svg-icons";

function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={scrolled ? "header scroll" : "header"}>
      <div className="logo">
        <h1><span>v</span>aibhav</h1>
      </div>

      <ul className="links">
        <li><a href="#hero">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#education">Education</a></li>
        <li><a href="#project">Projects</a></li>
        <li><a href="#certifications">Credentials</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <ul className="icons">
        <li><a href="https://github.com/vaibhavmaurya6392" target="_blank" rel="noreferrer"><FontAwesomeIcon icon={faGithub} /></a></li>
        <li><a href="https://www.instagram.com/" target="_blank" rel="noreferrer"><FontAwesomeIcon icon={faInstagram} /></a></li>
        <li><a href="https://www.linkedin.com/in/vaibhav-maurya-63676839a/" target="_blank" rel="noreferrer"><FontAwesomeIcon icon={faLinkedin} /></a></li>
      </ul>
    </header>
  );
}

export default Header;
