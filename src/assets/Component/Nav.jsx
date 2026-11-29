import { useEffect, useState } from "react";
import "./Nav.css";

function Nav() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const updateCurrentSection = () => {
      const headerHeight = document.querySelector(".site-header")?.offsetHeight ?? 0;
      const threshold = window.scrollY + headerHeight + 80;
      const sections = ["about", "projects"]
        .map((id) => document.getElementById(id))
        .filter((section) => section && section.getBoundingClientRect().top + window.scrollY <= threshold);
      const currentSection = sections.at(-1);
      const nextSection = currentSection?.id ?? "";
      const nextHash = currentSection ? `#${nextSection}` : "";

      setActiveSection((current) => current === nextSection ? current : nextSection);
      if (window.location.hash !== nextHash) {
        window.history.replaceState(
          null,
          "",
          `${window.location.pathname}${window.location.search}${nextHash}`,
        );
      }
    };

    window.addEventListener("scroll", updateCurrentSection, { passive: true });
    updateCurrentSection();

    return () => {
      window.removeEventListener("scroll", updateCurrentSection);
    };
  }, []);

  return (
    <header className="site-header">
      <nav className="nav" aria-label="Main navigation">
        <a href="#home" className="name1" aria-label="Bed Prasad Pokharel home">Bed Prasad Pokharel</a>
        <div className="nav-items">
          <a href="#about" className="nav-item" aria-current={activeSection === "about" ? "location" : undefined}>About</a>
          <a href="#projects" className="nav-item" aria-current={activeSection === "projects" ? "location" : undefined}>Projects</a>
        </div>
      </nav>
    </header>
  );
}

export default Nav;
