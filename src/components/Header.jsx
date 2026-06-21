import { useEffect, useState } from "react";
import { links } from "../links";
import { ArrowIcon } from "./ArrowIcon";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const closeMenu = () => setOpen(false);
    window.addEventListener("resize", closeMenu);
    return () => window.removeEventListener("resize", closeMenu);
  }, []);

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Shivam Kunwar home">SHIVAM<span>®</span></a>
      <nav className={open ? "nav-links open" : "nav-links"} aria-label="Main navigation">
        <a href="#about" onClick={() => setOpen(false)}>About</a>
        <a href="#work" onClick={() => setOpen(false)}>Projects</a>
        <a href="#experience" onClick={() => setOpen(false)}>Experience</a>
        <a href="#certifications" onClick={() => setOpen(false)}>Credentials</a>
        <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
      </nav>
      <div className="header-actions">
        <ThemeToggle />
        <a className="header-cta" href={links.email}>Say hello <ArrowIcon /></a>
        <button className="menu-button" type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}
