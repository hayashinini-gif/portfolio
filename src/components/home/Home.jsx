import React from 'react'
import './home.css'
import CV from '../../assets/CV.pdf'  
import me from '../../assets/Me.png'


import profilePhoto from '../../assets/haya1.png'

function Home() {
  return (

    <section id="home" className="home-section">

      <div className="home-bg-overlay"></div>

      <div className="container home-content">

        <div className="home-photo-wrapper">
          <img src={me} alt="Haya - Full stack Developer" className="home-photo" />
        </div>


        <p className="home-greeting">Hello, I'm</p>


        <h1 className="home-name">Haya</h1>


        <h2 className="home-title">Full Stack Web Developer</h2>

        <p className="home-bio">
          Full stack developer focused on quality, clarity, and craft. I build responsive,
          modern web applications — and I care just as much about how they look as how they work.
        </p>

        <div className="home-buttons">

          <a href={CV} download className="btn btn-primary">
            Download CV
          </a>

          <a href="#contact" className="btn btn-outline">
            Let's Talk
          </a>

        </div>

      </div>
    </section>
  )
}

export default Home
