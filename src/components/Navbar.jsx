import { useState, useEffect } from "react";
import "./Navbar.css";

const links = ["About", "Skills", "Projects", "Experience", "Certifications", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -40% 0px" }
    );
    links.forEach((l) => {
      const el = document.getElementById(l.toLowerCase());
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const scroll = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-container">
        <div className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <span className="logo-text">IP</span>
          <span className="logo-dot" />
        </div>

        <ul className="nav-links">
          {links.map((l) => (
            <li key={l}>
              <button
                className={`nav-link ${active === l.toLowerCase() ? "active" : ""}`}
                onClick={() => scroll(l.toLowerCase())}
              >
                {l}
              </button>
            </li>
          ))}
        </ul>

        <a
          href="mailto:imranhussian1705@gmail.com"
          className="nav-cta btn btn-primary"
        >
          Hire Me
        </a>

        <button className={`hamburger ${open ? "open" : ""}`} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>

      <div className={`mobile-menu ${open ? "open" : ""}`}>
        {links.map((l) => (
          <button key={l} className="mobile-link" onClick={() => scroll(l.toLowerCase())}>
            {l}
          </button>
        ))}
      </div>
    </nav>
  );
}
