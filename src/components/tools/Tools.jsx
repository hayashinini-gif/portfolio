import React from 'react'
import './tools.css'

import reactIcon      from '../../assets/react.svg'
import javascriptIcon from '../../assets/javascript.svg'
import css3Icon       from '../../assets/css3.svg'
import nodejsIcon     from '../../assets/nodejs.svg'
import mongodbIcon    from '../../assets/mongodb.svg'
import figmaIcon      from '../../assets/figma.svg'

const toolsData = [
  { name: 'React',       icon: reactIcon,      level: 'Intermediate' },
  { name: 'JavaScript',  icon: javascriptIcon, level: 'Intermediate' },
  { name: 'CSS3',        icon: css3Icon,        level: 'Advanced'     },
  { name: 'Node.js',     icon: nodejsIcon,     level: 'Beginner'     },
  { name: 'MongoDB',     icon: mongodbIcon,    level: 'Beginner'     },
  { name: 'Figma',       icon: figmaIcon,      level: 'Intermediate' },
]

function Tools() {
  return (
    <section id="tools" className="tools-section">
      <div className="container">

        <div className="section-title">
          <h2>Used <span>Tools</span></h2>
          <p>Technologies I work with</p>
        </div>

      
        <div className="tools-grid">

          {toolsData.map((tool) => (
            <div key={tool.name} className="tool-card">

              <img src={tool.icon} alt={tool.name} className="tool-icon" />

              <h4>{tool.name}</h4>

              <span className="tool-level">{tool.level}</span>

            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Tools
