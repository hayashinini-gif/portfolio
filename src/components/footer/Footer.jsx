import React from 'react'
import './footer.css'

function Footer() {

  const currentYear = new Date().getFullYear()

  return (
    <footer>
      <div className="container footer-content">

        <a href="#home" className="footer-logo">Haya.</a>

        {/* Quick navigation links */}
        <ul className="footer-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        {/* Copyright line — year updates automatically */}
        <p className="footer-copyright">
          © {currentYear} Haya. All rights reserved.
        </p>

      </div>
    </footer>
  )
}

export default Footer
