import React from 'react'
import './Footericon.css'
import { FaFacebook,FaTwitter,FaGooglePlus,FaLinkedin    } from "react-icons/fa";


function Footericon() {
  return (
    <div className="f-parent">
    <div className='footer-width width-aligment'>
    <div className="footer">
      <h4><FaFacebook /></h4>
      <h4><FaTwitter /></h4>
      <h4><FaGooglePlus /></h4>
      <h4><FaLinkedin /></h4>
    </div>
    </div>
    </div>
        
  )
}

export default Footericon
