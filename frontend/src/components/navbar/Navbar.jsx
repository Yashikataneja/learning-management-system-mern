import React from "react";
import { Link, useLocation } from "react-router-dom";
import { UserData } from "../../context/UserContext";
import "./navbar.css";

const Navbar = () => {
  const { isAuth } = UserData();
  const { pathname } = useLocation();

  const links = [
    { to: "/", label: "Home" },
    { to: "/courses", label: "Courses" },
    { to: "/about", label: "About" },
  ];

  return (
    <nav className="global-nav">
      <Link to="/" className="nav-brand">
        <span className="nav-brand-dot" />
        <span>Learnova</span>
      </Link>

      <div className="nav-links">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className={`nav-link ${pathname === l.to ? "nav-link-active" : ""}`}
          >
            {l.label}
          </Link>
        ))}
        {isAuth && (
          <Link
            to="/account"
            className={`nav-link ${pathname === "/account" ? "nav-link-active" : ""}`}
          >
            Account
          </Link>
        )}
      </div>

      <div className="nav-actions">
        {isAuth ? (
          <Link to="/account" className="nav-cta">My Account</Link>
        ) : (
          <>
            <Link to="/login" className="nav-signin">Sign In</Link>
            <Link to="/register" className="nav-cta">Start Free</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
