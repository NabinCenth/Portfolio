import "./Nav.css";

function Nav() {
  return (
    <header className="site-header">
      <nav className="nav" aria-label="Main navigation">
        <a href="#home" className="name1" aria-label="Bed Prasad Pokharel home">Bed Prasad Pokharel</a>
        <div className="nav-items">
          <a href="#about" className="nav-item">About</a>
          <a href="#projects" className="nav-item">Projects</a>
        </div>
      </nav>
    </header>
  );
}

export default Nav;
