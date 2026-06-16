import React from 'react'
import './contact.css'

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="container">

        <div className="section-title">
          <h2>Get In <span>Touch</span></h2>
          <p>I'm open to opportunities and collaborations</p>
        </div>

        <div className="contact-card">

          <p className="contact-message">
            Whether you have a project in mind, a question, or just want to say hi —
            my inbox is always open. I'll get back to you as soon as possible!
          </p>

          <div className="contact-options">

            <a href="mailto:haya.shinini@gmail.com" className="contact-option">
              <span className="contact-icon">✉</span>
              <div className="contact-text">
                <h4>Email</h4>
                <p>haya.shinini@gmail.com</p>
                <span className="contact-link">Send a message →</span>
              </div>
            </a>

            <a href="https://www.linkedin.com/in/haya-shinini" target="_blank" rel="noreferrer" className="contact-option">
              <span className="contact-icon">in</span>
              <div className="contact-text">
                <h4>LinkedIn</h4>
                <p>Connect with me</p>
                <span className="contact-link">View Profile →</span>
              </div>
            </a>

            <a href="https://github.com/hayashinini-gif" target="_blank" rel="noreferrer" className="contact-option">
              <span className="contact-icon">⌥</span>
              <div className="contact-text">
                <h4>GitHub</h4>
                <p>See my code</p>
                <span className="contact-link">View Repos →</span>
              </div>
            </a>

          </div>

          <a href="mailto:haya.shinini@gmail.com" className="btn btn-primary contact-btn">
            Say Hello 👋
          </a>

        </div>
      </div>
    </section>
  )
}

export default Contact
