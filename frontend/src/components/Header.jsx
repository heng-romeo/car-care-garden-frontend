import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ShoppingCart, Menu, X, UserRound } from "lucide-react";

import logo from "../assets/car-care-garden-logo.png";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-container">
        {/* LOGO */}
        <Link to="/" className="header-logo" onClick={closeMenu}>
          <img src={logo} alt="Car Care Garden" />
        </Link>

        {/* NAVIGATION */}
        <nav className={`header-nav ${menuOpen ? "active" : ""}`}>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>
          <NavLink to="/shop" onClick={closeMenu}>
            Lessons
          </NavLink>
          <NavLink to="/blog" onClick={closeMenu}>
            Blog
          </NavLink>
          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>
        </nav>

        {/* ACTIONS */}
        <div className="header-actions">
          <Link to="/login" className="header-login">
            <UserRound size={17} />
            <span>Login</span>
          </Link>

          <Link to="/shop" className="header-cart">
            <ShoppingCart size={19} />
            <span>Cart</span>
          </Link>
        </div>

        {/* MOBILE MENU */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>
    </header>
  );
}

export default Header;
