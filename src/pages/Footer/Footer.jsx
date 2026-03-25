import "./Footer.css";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>© 2026 Vaibhav Maurya. All rights reserved.</p>

        <div className="social-icons">
          <a href="https://github.com/vaibhavmaurya6392" target="_blank" rel="noreferrer"><FaGithub/></a>
          <a href="https://www.linkedin.com/in/vaibhav-maurya-63676839a/" target="_blank" rel="noreferrer"><FaLinkedin/></a>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer"><FaInstagram/></a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
