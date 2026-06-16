import React from 'react'
import './skills.css'

const skillCategories = [
  {
    title: 'Frontend Skills',
    icon: '🖥️',
    skills: [
      'Component-based development',
      'Responsive design',
      'React.js & JavaScript',
      'CSS3 & Tailwind CSS',
      'Clean UI implementation',
    ],
  },
  {
    title: 'UI/UX Basics',
    icon: '🎨',
    skills: [
      'Wireframing with Figma',
      'User-centered design',
      'Visual hierarchy',
      'Consistent spacing & typography',
      'Accessible color contrast',
    ],
  },
  
  {
    title: 'Team Collaboration',
    icon: '🤝',
    skills: [
      'Git & version control',
      'Clear communication',
      'Reading & writing documentation',
      'Giving & receiving feedback',
      'Agile workflow basics',
    ],
  },
]

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="container">

        <div className="section-title">
          <h2>My <span>Skills</span></h2>
          <p>Show strengths clearly</p>
        </div>

        <div className="skills-grid">

          {skillCategories.map((category) => (
            <div key={category.title} className="skill-category-card">

              <div className="skill-category-header">
                <span className="skill-category-icon">{category.icon}</span>
                <h3>{category.title}</h3>
              </div>

              <ul className="skill-list">
                {category.skills.map((skill) => (

                  <li key={skill} className="skill-item">
                    <span className="skill-dot">▹</span>
                    {skill}
                  </li>
                ))}
              </ul>

            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Skills
