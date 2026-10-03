import React from 'react'
import './about.css'

import profilePhoto from '../../assets/haya1.png'
import CV from '../../assets/CV.pdf'

function About() {
  return (
    <section id="about">
      <div className="container">

        <div className="section-title">
          <h2>About <span>Me</span></h2>
          <p>Get to know me a little better</p>
        </div>

        <div className="about-grid">

          <div className="about-photo-wrapper">
            <img src={profilePhoto} alt="Haya" className="about-photo" />
          </div>

          <div className="about-text">

            <div className="about-stats">

              <div className="stat-card">
                <h3>1+</h3>
                <p>Year of Experience</p>
              </div>

              <div className="stat-card">
                <h3>5+</h3>
                <p>Projects Completed</p>
              </div>

              <div className="stat-card">
                <h3>6+</h3>
                <p>Technologies</p>
              </div>

            </div>

            <p className="about-bio">
              Full stack developer focused on quality, clarity, and craft.
               I build responsive, modern web applications — and I care just
               as much about how they look as how they work.
            </p>

            <a href={CV} download className="btn btn-primary">
              Download CV
            </a>

          </div>
        </div>

      </div>
    </section>
  )
}

export default About
