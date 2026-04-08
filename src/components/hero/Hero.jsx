import React from "react";
import './hero.css'
import hero from '../../assets/hero.avif'
const Hero = () => {
  return (
    <>
      <section className="hero">
      <div className="hero-container">
    
        <div className="hero-left">
          <p className="tag">[ Hi, I'm ]</p>
          <h1>
            Sufyian <br /> Ahmed
          </h1>
          <p className="desc">
            l build tnn modern & respomaive tomatcbaee.
          </p>
          <div className="buttons">
            <button className="btn light">VIEW PROJECTS →</button>
            <button className="btn dark">Contact Me →</button>
          </div>
        </div>
        <div className="hero-right">
          <img
            src={hero} alt="3d shape"
          />
        </div>
      </div>
      <p className="scroll">Scroll for more ↓</p>
    </section>
    </>
  );
};

export default Hero;
