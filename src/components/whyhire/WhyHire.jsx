import React from 'react'
import './whyhire.css'

const reasons = [
  {
    icon: '🧠',
    title: 'Learning Mindset',
    description:
      'I adapt quickly to new technologies and continuously explore better approaches to solving problems, with a strong commitment to learning and growth.',
  },
  {
    icon: '🔍',
    title: 'Problem-Solving',
    description:
      'I simplify complex challenges into practical solutions and remain persistent until the job is done.',
  },
  {
    icon: '💬',
    title: 'Communication',
    description:
      'I communicate clearly, collaborate effectively, and bridge the gap between technical and non-technical perspectives.',
  },
  {
    icon: '✅',
    title: 'Code Quality',
    description:
      'I write clean, maintainable code and build solutions that are easy for others to understand, extend, and support.',
  },
  {
    icon: '🤝',
    title: 'Reliability',
    description:
      'I take ownership of my work, deliver on time, and can be counted on to follow through on my commitments.',
  },
]

function WhyHire() {
  return (
    <section id="whyhire" className="whyhire-section">
      <div className="container">
        <div className="section-title">
          <h2>Why Companies Should <span>Hire Me</span></h2>
          <p>What I bring to every team and project</p>
        </div>
        <div className="whyhire-grid">

          {reasons.map((reason) => (
            <div key={reason.title} className="whyhire-card">

              <span className="whyhire-icon">{reason.icon}</span>

              <h3>{reason.title}</h3>

              <p>{reason.description}</p>

            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default WhyHire
