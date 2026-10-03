import React from 'react'
import './tools.css'

import reactIcon      from '../../assets/react.svg'
import javascriptIcon from '../../assets/javascript.svg'
import css3Icon       from '../../assets/css3.svg'
import nodejsIcon     from '../../assets/nodejs.svg'
import mongodbIcon    from '../../assets/mongodb.svg'
import figmaIcon      from '../../assets/figma.svg'
import pythonIcon     from '../../assets/python.svg'
import nestjsIcon     from '../../assets/nestjs.svg'
import vueIcon        from '../../assets/vue.svg'
import expressIcon    from '../../assets/express.svg'
import nextjsIcon     from '../../assets/nextjs.svg'
import typescriptIcon from '../../assets/typescript.svg'

const toolsData = [
  { name: 'React',       icon: reactIcon,      level: 'Intermediate' },
  { name: 'JavaScript',  icon: javascriptIcon, level: 'Intermediate' },
  { name: 'CSS3',        icon: css3Icon,        level: 'Advanced'     },
  { name: 'Node.js',     icon: nodejsIcon,     level: 'Beginner'     },
  { name: 'MongoDB',     icon: mongodbIcon,    level: 'Beginner'     },
  { name: 'Figma',       icon: figmaIcon,      level: 'Intermediate' },
  { name: 'Python',      icon: pythonIcon,     level: 'Intermediate' },
  { name: 'TypeScript',  icon: typescriptIcon, level: 'Intermediate' },
  { name: 'Next.js',     icon: nextjsIcon,     level: 'Intermediate' },
  { name: 'Express',     icon: expressIcon,    level: 'Intermediate' },
  { name: 'NestJS',      icon: nestjsIcon,     level: 'Beginner'     },
  { name: 'Vue 3',       icon: vueIcon,        level: 'Beginner'     },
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
