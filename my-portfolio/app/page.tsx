import "./styles/home.css";

export default function HomePage() {
  return (
    <div className="home">
      <section className="hero">

        <img src="/Anand.jpg" alt="Anand" className="profile-pic" />

        <h1>
          Hi, I'm <span className="name-highlight">Anand</span> 👋
        </h1>

        <p className="tagline">
          Full Stack Developer specializing in building modern, clean, and fast web applications.
        </p>

        <div className="hero-buttons">
          <a href="/project" className="btn">View Projects</a>
          <a href="/contact" className="btn-outline">Contact Me</a>
        </div>

      </section>
    </div>
  );
}
