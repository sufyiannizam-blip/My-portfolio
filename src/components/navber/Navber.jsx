import React from 'react'
import './navber.css'
import { Moon } from 'lucide-react';
import { Globe } from 'lucide-react';
import { Trophy } from 'lucide-react';
import { ChevronDown } from 'lucide-react';
const Navber = () => {
  return (
    <>
      <div className="nevbar">
        <div className="nevbar-left">
          <h2>Portfolio</h2>
        </div>

        <div className="nevbar-right">
            <div className="nevbar-icon">
            <Moon size={18}/>
            </div>
            <div className="nevbar-droup-down-list">
                <button><div><Globe size={18} color="rgb(78,144,226)"/></div> ENGLISH <div><ChevronDown size={18} color="rgb(150,150,150)"/></div></button>
            </div>
            <div className="nevbar-button">
                <button><div><Trophy color="rgb(244,159,30)" size={15}/></div> Leaderboard </button>
            </div>
            <div className="nevbar-login">
                <a href=""><button className="btn">Sing in</button></a>
                <button className="bttn">sing up</button>
            </div>
            
        </div>
      </div>
    </>
  )
}

export default Navber
