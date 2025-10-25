import React from 'react'
import './ProjectDetail.css'
import { FaBookDead,FaCode  } from "react-icons/fa";
import { GrCurrency } from "react-icons/gr";



function ProjectDetail() {
  return (
    <div className='projects width-aligment'>
      <img src="kuala-lumpur.jpg" alt="logo" />
      <div className="projects-detail">
        <div className="education">
            <span><FaBookDead /> </span>
            <div className="edu-content">
                <h3>Education</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit maiores nam, aperiam minima assumenda voluptate velit.</p>
            </div>
        </div>
        <div className="technology">
            <span><FaCode  /> </span>
            <div className="tech-content">
                <h3>Technology</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit maiores nam, aperiam minima assumenda voluptate velit.</p>
            </div>
        </div>
        <div className="finance">
            <span><GrCurrency /> </span>
            <div className="fia-content">
                <h3>Finance</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit maiores nam, aperiam minima assumenda voluptate velit.</p>
            </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectDetail
