import React from 'react'
import './Ourmembers.css'
import { IoLogoTwitter } from "react-icons/io";


function Ourmembers() {
  return (
    <div className='our-members width-aligment'>
      <div className="members-content">
        <h1>Our team members</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugit, error amet numquam iure provident voluptate esse quasi, veritatis totam voluptas nostrum quisquam eum porro a pariatur accusamus veniam.</p>
      </div>
      <div className="members-detail">
        <div className="member-card">
            <img src="woman-1.jpg" alt="logo" />
            <div className="mem-data">
                <h3>Nicole West</h3>
                <h5>Lead Designer</h5>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quod eos id officiis hic tenetur.</p>
                <h4><IoLogoTwitter />@nicolewest</h4>
            </div>
        </div>
        <div className="member-card-2">
            <img src="woman-2.jpg" alt="logo" />
            <div className="wo-data">
                <h3>Hannah Cruz</h3>
                <h5>Photographer</h5>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quod eos id officiis hic tenetur.</p>
                <h4><IoLogoTwitter />@hannahcruz</h4>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Ourmembers
