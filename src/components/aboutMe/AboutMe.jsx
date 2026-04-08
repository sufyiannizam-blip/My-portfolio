import React from 'react'
import './about.css'
import sufiyan from '../../assets/zSRgnK.jpg'
const AboutMe = () => {
  return (
    <>
    <div className="about-section">
      <div className="about">
      <div className="hero-left">
        <h1>
          KENTO <br /> KAWAZOE
        </h1>

        <p className="subtitle">Web Developer / Designer</p>

        <p className="email">
          For business inquiries, email me at <br />
          sufiyannizam@gmail.com
        </p>
      </div>

      <div className="about-right">
        <h2>ABOUT ME</h2>
        <div className="line"></div>

        <p>
          I am currently in my final year of Bachelor of Information Technology
          at Adelaide University.
        </p>

        <p>
          My main focus is web development, and I have worked on several full-stack
          personal projects. I enjoy exploring new technologies and experimenting
          with creative ideas.
        </p>

        <p>
          Outside of programming, I create origami art, play basketball, tennis,
          and chess.
        </p>
      </div>
</div>
 <section className="motivation">
      <div className="motivation-container">
        
        {/* Left Content */}
        <div className="motivation-text">
          <h2>MOTIVATION</h2>
          <div className="line"></div>

          <p>
            I'm a full-stack developer with a growing focus on frontend development.
          </p>
          <p>
            While I'm still exploring where I want my career to evolve, I've
            discovered that building user interfaces is what excites me the most.
          </p>
          <p>
            That's why I'm currently dedicating my energy to improving both my
            technical execution and design sensitivity on the frontend.
          </p>
        </div>

        {/* Right Image */}
        <div className="motivation-image">
          <img src={sufiyan} alt="Motivation" />
        </div>

      </div>
    </section>

    <section className="skills">
      <h2 className="skills-title">SKILLS</h2>
      <div className="line"></div>

      <div className="skills-container">

        {/* Frontend */}
        <div className="skills-box">
          <h3>FRONTEND</h3>
          <div className="tags">
            <span>TypeScript</span>
            <span>React.js</span>
            <span>Next.js</span>
            <span>Tailwind CSS</span>
            <span>Motion</span>
            <span>React Three Fiber</span>
            <span>Zustand</span>
          </div>
        </div>

        {/* Backend */}
        <div className="skills-box">
          <h3>BACKEND</h3>
          <div className="tags">
            <span>TypeScript</span>
            <span>Node.js</span>
            <span>Python</span>
            <span>Java</span>
            <span>FastAPI</span>
            <span>SQL</span>
          </div>
        </div>

        {/* Tools */}
        <div className="skills-box">
          <h3>TOOLS</h3>
          <div className="tags">
            <span>Windows</span>
            <span>VSCode</span>
            <span>Cursor</span>
            <span>Git</span>
            <span>Figma</span>
            <span>Blender</span>
          </div>
        </div>

      </div>
    </section>
</div>
    
    </>
  )
}

export default AboutMe
