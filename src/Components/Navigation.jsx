import React from 'react'
import { FaPlay } from "react-icons/fa6";
import './Navigation.css'


function Navigation() {
  return (
    <div className="bg-parent">
      <div className="container width-aligment">
        <div className="nav-bar">
            <div className="bar-left">
                <h1>Material Landing</h1>
            </div>
            <div className="bar-right">
                <li><a href="">About</a></li>
                <li><a href="">Projects</a></li>
                <li><a href="">Pricing</a></li>
                <li><a href="">Team</a></li>
                <li><a href="">Contact</a></li>
                <button>Download</button>
            </div>
        </div>
        <div className="hero-section">
            <h1>Your Success is Our Mission.</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rem repellendus quasi fuga nesciunt dolorum nulla magnam veniam sapiente, fugiat! Commodi sequi non animi ea dolor molestiae iste.</p>
            <div className="btns">
                <button className='btn-1'><FaPlay />VIEW DEMO</button>
                <button className='btn-2'>LEARN MORE</button>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Navigation
