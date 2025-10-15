import React from "react";

const projects = [
  {
    title: "ATM Management System",
    description: "The ATM Management System is a Java-based application that simulates basic ATM operations for users. It allows customers to create accounts, check balances, deposit money, withdraw cash, and view transaction history in a secure and user-friendly environment.",
    link: "https://github.com/chandragiriharikrishnareddy/RealTimeProject1/tree/main/signup/src/main/webapp"
  },
  {
    title: "Signup & Loginpage Application",
    description: "The Signup and Login Application is a secure user authentication system that allows users to register, log in, and manage their sessions. It ensures that only verified users can access the application’s protected pages.",
    link: "https://github.com/chandragiriharikrishnareddy/RealTimeProjects/tree/master/src/main/webapp"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="project-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link} target="_blank" rel="noreferrer">🔗 View Project</a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
