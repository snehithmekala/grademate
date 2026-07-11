import "./Navbar.css";

function Navbar({ darkMode, setDarkMode }) {

  const scrollToSection = (id) => {
  console.log("Button clicked:", id);

  const section = document.getElementById(id);

  console.log(section);

  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
};

  return (
    <header className="navbar">
      <div className="container">
        <div className="logo">
          🎓 <span>GradeMate</span>
        </div>

        <nav>
          <ul className="nav-links">
            <li>
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("home");
                }}
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("about");
                }}
              >
                About
              </a>
            </li>
          </ul>
        </nav>

        <div className="nav-buttons">
          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          <button
            className="start-btn"
            onClick={() => scrollToSection("calculator")}
          >
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;