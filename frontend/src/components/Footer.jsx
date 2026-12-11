import { Link } from "react-router-dom";
import { Leaf, ArrowUpRight, CarFront } from "lucide-react";
import logo from "../assets/car-care-garden-logo.png";

import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <img src={logo} alt="Car Care Garden Logo" />
          </Link>

          <p>
            Learn practical car care skills, understand your vehicle, and drive
            with confidence.
          </p>

          <div className="footer-socials">{/* Your social links */}</div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-links">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/shop">All Lessons</Link>
          <Link to="/about">About Us</Link>
          <Link to="/blog">Blog</Link>
        </div>

        {/* ACCOUNT */}
        <div className="footer-links">
          <h3>My Account</h3>
          <Link to="/login">Login</Link>
          <Link to="/register">Create Account</Link>
          <Link to="/shop">My Lessons</Link>
        </div>

        {/* SUPPORT */}
        <div className="footer-links">
          <h3>Information</h3>
          <Link to="/contact">Contact Us</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
        </div>
      </div>

      {/* FOOTER BOTTOM */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Car Care Garden. All rights reserved.
        </p>

        <span>
          Made for Better Car Care <Leaf size={16} />
        </span>
        <button
          className="footer-top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
        >
          Back to Top <ArrowUpRight size={16} />
        </button>
      </div>
    </footer>
  );
}

export default Footer;
