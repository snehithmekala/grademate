import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <h2>🎓 GradeMate</h2>

        <p className="footer-description">
          Making GPA calculation fast, simple and accurate for every student.
        </p>

        <div className="footer-contact">
          <a href="mailto:YOUR_EMAIL">
            📧 snehith.mekala12@gmail.com
          </a>
        </div>

        <p className="footer-tech">
          ❤️ Crafted with React + Vite
        </p>

        <hr />

        <p className="footer-copy">
          © 2026 GradeMate | Developed by <strong>Snehith Mekala and chat patner</strong>
        </p>

      </div>

    </footer>
  );
}

export default Footer;