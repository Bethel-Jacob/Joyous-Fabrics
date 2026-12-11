import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { site } from "../data/site";


export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false); 

  return (
    <header className="header container">
      <Link to="/" className="logo" onClick={closeMenu}>
      <img src="/images/joyous-logo.jpeg"
            alt="Joyous Fabric & More"
            className="brand-logo"
      />
      </Link>

      <nav id="mobile-navigation"
      className={`nav-menu ${menuOpen ? "open" : ""}`}>
      {site.nav.map((n) => ( 
      <NavLink key={n.to}
        to={n.to}
        end={n.to === "/"}
        className={({ isActive }) => isActive ? "active" : ""}
        onClick={closeMenu}>
          {n.label}
        </NavLink>
      ))}
      
      <a 
        href="tel:08037002118" className="mobile-bag" onClick={closeMenu}>Call Us</a>
        </nav>
      <a 
        href="tel:08037002118" className="bag desktop-bag">Call Us</a>

        <button type="button" className={`menu-toggle ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen((open) => ! open)} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation">
          <span></span>
          <span></span>
          <span></span>
          </button>  
    </header>
  );
}