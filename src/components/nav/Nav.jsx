import React, { useState, useEffect } from 'react'
import './nav.css'

function Nav() {

  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {

    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact']

      sections.forEach(id => {
        const section = document.getElementById(id)
        if (section) {
          const top = section.offsetTop - 120 
          const bottom = top + section.offsetHeight
          if (window.scrollY >= top && window.scrollY < bottom) {
            setActiveSection(id) 
          }
        }
      })
    }

    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)

  }, [])

  return (
    <nav>
      {/* Logo — clicking it scrolls back to top */}
      <a href="#home" className="nav-logo">Haya.</a>

      {/* Navigation links — each links to a section by its ID */}
      <ul className="nav-links">
        <li>
          {/* className 'active' is added when this section is on screen */}
          <a href="#home" className={activeSection === 'home' ? 'active' : ''}>Home</a>
        </li>
        <li>
          <a href="#about" className={activeSection === 'about' ? 'active' : ''}>About</a>
        </li>
        <li>
          <a href="#skills" className={activeSection === 'skills' ? 'active' : ''}>Skills</a>
        </li>
        <li>
          <a href="#projects" className={activeSection === 'projects' ? 'active' : ''}>Projects</a>
        </li>
        <li>
          <a href="#contact" className={activeSection === 'contact' ? 'active' : ''}>Contact</a>
        </li>
      </ul>
    </nav>
  )
}

export default Nav
