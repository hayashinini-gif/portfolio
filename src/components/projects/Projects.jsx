import React from 'react'
import './projects.css'
import p1 from '../../assets/figma1.png'
import p2 from '../../assets/checkout.png'

const projectsData = [
  {
    id: 1,
    image: p1,
    title: 'Home Services Website',
    description: 'A responsive web application built with Pure HTML and CSS.',
    github: 'https://github.com/hayashinini-gif/myproject',
  },
  {
    id: 2,
    image: p2,
    title: 'Checkout Website Page',
    description: 'A responsive web application built with React and Node.js.',
    github: 'https://github.com/hayashinini-gif/checkout', 
  },
]

function Projects() {
  return (
    <section id="projects">
      <div className="container">

        <div className="section-title">
          <h2>My <span>Projects</span></h2>
          <p>Things I've built so far</p>
        </div>

        <div className="projects-grid">

          {projectsData.map((project) => (
            <div key={project.id} className="project-card">

              <div className="project-image-wrapper">
                <img src={project.image} alt={project.title} className="project-image" />

                <div className="project-overlay">
                  <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-outline">
                    GitHub
                  </a>
                </div>
              </div>

              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Projects
