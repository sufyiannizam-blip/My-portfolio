import React from 'react'
import './footer.css'
const Footer = () => {
  return (
    <>
      <footer className="footer">
      <div className="footer-container">

        {/* Left */}
        <div className="footer-left">
          <h3>Sufiyan Ahmed</h3>
          <p>Full Stack Developer focused on frontend experiences.</p>
        </div>

        {/* Center */}
        <div className="footer-center">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Skills</a></li>
            <li><a href="#">Projects</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        {/* Right */}
        <div className="footer-right">
          <h4>Connect</h4>
          <div className="socials">
            <a href="https://github.com/sufyiannizam-blip">GitHub</a>
            <a href="https://www.linkedin.com/in/sufyan-nizam-39521038a/">LinkedIn</a>
            <a href="https://www.instagram.com/sufiyan_nizam/">Instagram</a>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>© 2026 sufiyan. All rights reserved.</p>
      </div>
    </footer>
    </>
  )
}

export default Footer
