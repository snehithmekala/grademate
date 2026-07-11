import "./Features.css";

const features = [
  {
    icon: "⚡",
    title: "Fast Calculation",
    description: "Calculate SGPA & CGPA in seconds with accurate results."
  },
  {
    icon: "🎓",
    title: "University Mode",
    description: "Preloaded subjects and credits for supported universities."
  },
  {
    icon: "📝",
    title: "Custom Mode",
    description: "Works for every college or institution."
  },
  {
    icon: "📱",
    title: "Responsive Design",
    description: "Use GradeMate on desktop, tablet, or mobile."
  }
];

function Features() {
  return (
    <section className="features" id="about">

      <div className="section-title">
        <h2>Why Students Love GradeMate</h2>
        <p>
          Everything you need to calculate your SGPA & CGPA
          quickly and accurately.
        </p>
      </div>

      <div className="features-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <div className="icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>

    </section>
  );
}
export default Features;