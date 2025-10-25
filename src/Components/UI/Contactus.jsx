import React from 'react'
import './Contactus.css'
import { IoLocationSharp,IoCall  } from "react-icons/io5";
import { IoIosMailUnread,IoIosSend  } from "react-icons/io";



function Contactus() {
  return (
    <div className='contact-bg'>
        <div className="contact-width width-aligment">
      <div className="contact-detail">
        <h1>Contact Us</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugit, error amet numquam iure provident voluptate esse quasi, veritatis totam voluptas nostrum quisquam eum porro a pariatur accusamus veniam.</p>
      </div>
      <div className="contact-login">
        <div className="user-data">
            <div className="name">
                <input type="text" placeholder='Your name'/>
                <input type="email" placeholder='Your email'/>
            </div>
            <div className="sub">
                <input type="text" placeholder='Subject' />
            </div>
            <div className="message">
                <input type="text" placeholder='Message' />
            </div>
            <button><span><IoIosSend  />Send</span></button>
        </div>
        <div className="company-loca">
        <div className="location">
            <span><IoLocationSharp /></span>
            <h3>140, City Center, New York, U.S.A</h3>
        </div>
        <div className="caller">
            <span><IoCall /></span>
            <h3>+ 01 234 567 89</h3>
        </div>
        <div className="mail">
            <span><IoIosMailUnread /></span>
            <h3>contact@company.com</h3>
        </div>
        </div>
      </div>
      </div>
    </div>
  )
}

export default Contactus
