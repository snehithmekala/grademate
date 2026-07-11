import "./Hero.css";

function Hero() {
  const scrollToCalculator = () => {
    const calculator = document.getElementById("calculator");

    if (calculator) {
      calculator.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <div className="hero-left">

          <span className="badge">
            🚀 Fast • Accurate • Easy
          </span>

          <h1>
            The Smartest Way
            <br />
            to Calculate Your
            <br />
            <span>SGPA & CGPA</span>
          </h1>

          <p>
            Calculate your GPA in seconds by entering your
            subjects, credits, and grades. Works for every
            college and university.
          </p>

          <div className="hero-features">
            <span>✅ Any College</span>
            <span>✅ Fast Calculation</span>
            <span>✅ Instant Results</span>
          </div>

          <button
            className="hero-btn"
            onClick={scrollToCalculator}
          >
            Get Started →
          </button>

        </div>

        <div className="hero-right">

          <div className="preview-card">

            <h3>Smart GPA Calculator</h3>

            <div className="preview-row">
              <span>Subjects</span>
              <strong>6</strong>
            </div>

            <div className="preview-row">
              <span>Credits</span>
              <strong>21</strong>
            </div>

            <div className="preview-row">
              <span>Expected GPA</span>
              <strong>9.14</strong>
            </div>

            <button onClick={scrollToCalculator}>
              Start Calculating
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;