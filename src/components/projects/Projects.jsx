import React from 'react'
import './projects.css'
import p1 from '../../assets/figma1.png'
import p2 from '../../assets/checkout.png'
import p4 from '../../assets/Gars.png'
import p3 from '../../assets/opti.png'
import p5 from '../../assets/spark.png'
import p6 from '../../assets/log.png'
import p8 from '../../assets/use.png'
import p7 from '../../assets/case.png'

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
  {
    id: 3,
    image: p3,
    title: 'OptiCart Online Appliances Shopping Website',
    description: 'A Full Stack E-CCommerce Web Application built with React, Node.js, Express.js, and MongoDB.',
    github: 'https://github.com/hayashinini-gif/MERN-Stack', 
  },
   {
    id: 4,
    image: p4,
    title: 'GameZone Arena Website',
    description: 'Gaming Arena Reservation System built with Next.js,TypeScript, and MongoDB.',
    github: 'https://github.com/hayashinini-gif/Next.js-Project', 
  },
  {
    id: 5,
    image: p5,
    title: 'Sparkly Online Learning Platform',
    description: 'An online learning platform built with Vue 3, TypeScript, NestJS, and MongoDB  ',
    github: 'https://github.com/hayashinini-gif/Next.js-Project', 
  },
   {
    id: 6,
    image: p6,
    title: 'Wholesale Accounting Business Management System',
    description: 'An online learning platform built with Vue 3, TypeScript, NestJS, and MongoDB  ',
    github: 'https://github.com/hayashinini-gif/Wholesale-Accounting-Business-Management-System-Python-Django-', 
  },
   {
    id: 7,
    image: p7,
    title: 'Cases Management System',
    description: 'An online learning platform built with Vue 3, TypeScript, NestJS, and MongoDB  ',
    github: 'https://github.com/hayashinini-gif/Cases-Management-System', 
  },
   {
    id: 8,
    image: p8,
    title: 'User Management System',
    description: 'An online learning platform built with Vue 3, TypeScript, NestJS, and MongoDB  ',
    github: 'https://github.com/hayashinini-gif/User-management-FastAPI-React', 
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
