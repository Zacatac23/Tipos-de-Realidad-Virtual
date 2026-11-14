import React from "react";
import { NavLink } from "react-router-dom";
import "./NavBar.css";

const LINKS = [
  { to: "/tipos", label: "Tipos de RV" },
  { to: "/usos", label: "Usos y aplicaciones" },
  { to: "/sentidos", label: "Inmersión sensorial" },
  { to: "/niveles", label: "Niveles de Inmersión" },
  { to: "/etica", label: "Ética" },
];

export default function NavBar() {
  return (
    <nav className="site-nav">
      <div className="site-nav-inner">
        <span className="site-nav-brand">Realidad extendida · XR</span>
        <div className="site-nav-links">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                "site-nav-link" + (isActive ? " active" : "")
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
