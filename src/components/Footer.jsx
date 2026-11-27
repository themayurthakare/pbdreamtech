import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div>
          <img className="footer-logo" src="/logo.png" alt="PB DreamTech" />
          <p>Learn practical skills. Build your future.</p>
        </div>

        <div className="footer-links">
          <Link to="/courses">Courses</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <p className="copyright">© {new Date().getFullYear()} PB DreamTech</p>
      </div>
    </footer>
  );
}