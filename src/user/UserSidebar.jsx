
import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import "./UserSidebar.css";

function UserSidebar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [pillStyle, setPillStyle] = useState({
    left: 0,
    width: 0,
  });

  const navRef = useRef(null);
  const location = useLocation();

  const links = [
    { name: "Home", path: "/user", end: true },
    { name: "Courses", path: "/user/courses" },
    { name: "Tracking", path: "/user/tracking" },
    { name: "Settings", path: "/user/settings" },
  ];

  const closeMenu = () => setMenuOpen(false);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Close menu with Escape
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeMenu();
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  // Moving active pill
  useEffect(() => {
    const updatePill = () => {
      const nav = navRef.current;
      if (!nav) return;

      const activeLink = nav.querySelector(".nav-link.active");

      if (!activeLink) return;

      const navRect = nav.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();

      setPillStyle({
        left: linkRect.left - navRect.left,
        width: linkRect.width,
      });
    };

    updatePill();

    const frame = requestAnimationFrame(updatePill);
    window.addEventListener("resize", updatePill);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", updatePill);
    };
  }, [location.pathname]);

  const renderLinks = (mobile = false) =>
    links.map((link) => (
      <NavLink
        key={link.path}
        to={link.path}
        end={link.end}
        className={({ isActive }) =>
          `${mobile ? "mobile-link" : "nav-link"} ${
            isActive ? "active" : ""
          }`
        }
        onClick={closeMenu}
      >
        {link.name}
      </NavLink>
    ));

  return (
    <>
      <nav className="navbar user-navbar">
        {/* LOGO */}
        <NavLink to="/user" className="logo" onClick={closeMenu}>
          <img src="/logo.png" alt="Learnova Logo" />
        </NavLink>

        {/* DESKTOP NAVIGATION */}
        <div className="nav-menu" ref={navRef}>
          <span
            className="active-pill"
            style={{
              left: `${pillStyle.left}px`,
              width: `${pillStyle.width}px`,
            }}
          />

          {renderLinks()}
        </div>

        {/* HAMBURGER */}
        <button
          type="button"
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>

        {/* MOBILE MENU */}
        <div className={`mobile-menu ${menuOpen ? "show" : ""}`}>
          {renderLinks(true)}
        </div>
      </nav>

      {/* MOBILE BACKDROP */}
      {menuOpen && (
        <button
          type="button"
          className="user-navbar-backdrop"
          onClick={closeMenu}
          aria-label="Close navigation menu"
        />
      )}
    </>
  );
}

export default UserSidebar;
