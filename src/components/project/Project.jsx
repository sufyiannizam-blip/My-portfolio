import React from "react";
import "./project.css";
import capture from '../../assets/Capture.png';
import  Apple  from "../../assets/Apple.png";
import bykea from '../../assets/Byhea.png';
import caklora from '../../assets/caklora.png'
const Project = () => {
  return (
    <>
      <section className="work">
        <div className="container">
          <h2 className="title">
            Work <span>(4)</span>
          </h2>

          <div className="work-grid">

            <div className="card">
              <img src={capture} alt="work" />

              <h3>bol's inspiring way of gift giving.</h3>

              <p>AI Design / User research & Testing / UX Design</p>
            </div>

            <div className="card">
              <img src={Apple} alt="work" />

              <h3>Iquality's data visualization.</h3>

              <p>Product Design / Design System / Concepting</p>
            </div>
          </div>
       <br />
        <br />
          <div className="work-grid">

            <div className="card">
              <img src={bykea} alt="work" />

              <h3>bol's inspiring way of gift giving.</h3>

              <p>AI Design / User research & Testing / UX Design</p>
            </div>


            <div className="card">
              <img src={caklora} alt="work" />

              <h3>Iquality's data visualization.</h3>

              <p>Product Design / Design System / Concepting</p>
            </div>
            
          </div>
        </div>
      </section>
    </>
  );
};

export default Project;
