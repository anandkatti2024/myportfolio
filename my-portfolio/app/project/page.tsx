import "../styles/projects.css";

export default function Projects() {
  return (
    <section className="projects-section">
      <h1 className="heading">My Projects</h1>

      <div className="projects-grid">

        <div className="project-card animated-card">
          <h3>GenUI</h3>
          <p>A simple UI components project built in JavaScript.</p>
          <div className="btn-box">
            <a href="https://github.com/anandkatti2024/GenUI" target="_blank">Code</a>
          </div>
        </div>
        

        <div className="project-card animated-card">
          <h3>Expense Tracker (MERN)</h3>
          <p>Full-stack MERN expense tracker with authentication & analytics.</p>
          <div className="btn-box">
            <a href="https://github.com/anandkatti2024/Expense-Tracker" target="_blank">Code</a>
          </div>
        </div>

        <div className="project-card animated-card">
          <h3>Super-Market Billing System</h3>
          <p>C++ billing system using OOP & file handling.</p>
          <div className="btn-box">
            <a href="https://github.com/anandkatti2024/Super-Market-Billing-System" target="_blank">Code</a>
          </div>
        </div>

        <div className="project-card animated-card">
          <h3>Snake Game</h3>
          <p>Console-based snake game built in C++.</p>
          <div className="btn-box">
            <a href="https://github.com/anandkatti2024/Snake-Game" target="_blank">Code</a>
          </div>
        </div>

     
        
        <div className="project-card animated-card">
          <h3>Tic-Tac-Toe</h3>
          <p>A simple 2-player Tic-Tac-Toe game built using JavaScript.</p>
          <div className="btn-box">
            <a href="https://github.com/anandkatti2024/Tic-Tac-Toe" target="_blank">Code</a>
          </div>
        </div>
        <div className="project-card animated-card">
          <h3>Rock-Paper-Scissor</h3>
          <p>Classic Rock-Paper-Scissor game built using JavaScript.</p>
          <div className="btn-box">
            <a href="https://github.com/anandkatti2024/Rock-Paper-Scissor-" target="_blank">Code</a>
          </div>
        </div>

      </div>
    </section>
  );
}
