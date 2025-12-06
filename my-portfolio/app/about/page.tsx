import "../styles/about.css";

export default function AboutPage() {
  return (
    <div className="about">
      <h1>About Me</h1>

      {/* Short Intro */}
      <p className="intro">
        I'm <strong>Anand</strong>, a passionate full-stack developer who loves
        building clean, fast and scalable web applications. I enjoy working across
        the full stack — from crafting beautiful UI to designing efficient backend
        systems and APIs.
      </p>

      {/* Journey Section */}
      <h2>My Journey</h2>
      <p>
        I’m currently pursuing my <strong>B.Tech in ISE</strong> and building
        multiple real-world projects that strengthen my full-stack development
        skills. I enjoy learning new technologies, improving UI designs, and
        exploring modern web development tools.
      </p>

      {/* Skills Section */}
      <h2>Technical Skills</h2>

      <div className="skills-grid">
        <div>
          <h3>Languages</h3>
          <ul>
            <li>JavaScript</li>
            <li>TypeScript</li>
            <li>C</li>
            <li>C++</li>
            <li>SQL</li>
          </ul>
        </div>

        <div>
          <h3>Frontend</h3>
          <ul>
            <li>Next.js</li>
            <li>React</li>
            <li>Tailwind CSS</li>
            <li>HTML / CSS</li>
          </ul>
        </div>

        <div>
          <h3>Backend</h3>
          <ul>
            <li>Node.js</li>
            <li>Express.js</li>
            <li>REST APIs</li>
            <li>JWT Authentication</li>
          </ul>
        </div>

        <div>
          <h3>Databases</h3>
          <ul>
            <li>MongoDB</li>
            <li>MySQL</li>
         
          </ul>
        </div>

        <div>
          <h3>Tools & Other</h3>
          <ul>
            <li>Git & GitHub</li>
            
            <li>VS Code</li>
            <li>Linux Basics</li>
          </ul>
        </div>
      </div>

      {/* Strengths Section */}
      <h2>What I Bring</h2>
      <ul className="highlights">
        <li>Strong debugging and problem-solving skills</li>
        <li>Clean code practices and efficient workflow</li>
        <li>Ability to learn and adapt quickly</li>
        <li>Good understanding of full-stack project structure</li>
      </ul>

     

      {/* Interests Section */}
      <h2>Interests</h2>
      <p>
        Outside coding, I enjoy playing cricket, exploring tech content,
        and trying new frameworks and tools to sharpen my development skills.
      </p>

      {/* Resume Button */}
      <div className="resume-btn">
        <a href="/Anand_Resume.pdf" className="btn" download>
          Download Resume
        </a>
      </div>
    </div>
  );
}
